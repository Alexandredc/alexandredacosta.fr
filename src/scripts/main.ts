import { counterValue, resolveTheme, themeColors, type Theme } from './motion';

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Theme: dark by default, remembered in localStorage('theme'). The initial class is set inline in <head>. */
function readStoredTheme(): string | null {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function applyTheme(theme: Theme, persist: boolean) {
  root.classList.toggle('t-dark', theme === 'dark');
  root.classList.toggle('t-light', theme === 'light');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme]);
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach(button => {
    const label = theme === 'dark' ? button.dataset.labelLight : button.dataset.labelDark;
    if (label) button.setAttribute('aria-label', label);
  });
  if (persist) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable (private mode): the choice lasts for this page only */
    }
  }
}

applyTheme(resolveTheme(readStoredTheme()), false);
document.querySelectorAll('[data-theme-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    applyTheme(root.classList.contains('t-dark') ? 'light' : 'dark', true);
  });
});

/* Hero spotlight follows the cursor (fine pointers only, one style write per frame) */
const hero = document.getElementById('top');
const spot = document.getElementById('spot');
if (hero && spot && !reduced && window.matchMedia('(pointer: fine)').matches) {
  let frame = 0;
  let x = 0;
  let y = 0;
  const move = () => {
    frame = 0;
    spot.style.transform = `translate(${x}px, ${y}px)`;
  };
  hero.addEventListener(
    'pointermove',
    event => {
      const rect = hero.getBoundingClientRect();
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
      if (!frame) frame = requestAnimationFrame(move);
    },
    { passive: true }
  );
  hero.addEventListener('pointerleave', () => {
    x = hero.clientWidth / 2;
    y = 300;
    if (!frame) frame = requestAnimationFrame(move);
  });
}

/*
 * Stat counters: 0 → value, 1.6 s ease-out cubic, after 650 ms.
 * The existing text node is mutated (never replaced): a new text node would become a new
 * Largest Contentful Paint candidate on every frame.
 */
const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
if (!reduced && counters.length) {
  const DURATION = 1600;
  const items = counters.map(el => {
    if (!el.firstChild) el.append('');
    return { node: el.firstChild as Text, target: Number(el.dataset.count) };
  });
  items.forEach(({ node }) => (node.nodeValue = '0'));
  setTimeout(() => {
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const elapsed = now - start;
      items.forEach(({ node, target }) => (node.nodeValue = String(counterValue(target, elapsed, DURATION))));
      if (elapsed < DURATION) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, 650);
}

/* Scroll reveal */
const revealed = document.querySelectorAll('[data-rv]');
if (reduced || !('IntersectionObserver' in window)) {
  revealed.forEach(el => el.classList.add('in'));
} else {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
  );
  revealed.forEach(el => observer.observe(el));
}

/* Flip cards on touch screens: the first tap flips the card, the second opens the link */
if (window.matchMedia('(hover: none)').matches) {
  const cards = document.querySelectorAll<HTMLAnchorElement>('[data-flip]');
  cards.forEach(card => {
    card.addEventListener('click', event => {
      if (card.classList.contains('is-flipped')) return;
      event.preventDefault();
      cards.forEach(other => other.classList.remove('is-flipped'));
      card.classList.add('is-flipped');
    });
  });
}
