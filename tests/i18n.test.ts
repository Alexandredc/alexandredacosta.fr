import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultLang, homePaths, languages, ui } from '../src/i18n/ui.ts';

/** Lists every leaf path of a dictionary, with array indexes, e.g. `hero.words.0.caption`. */
function leaves(value: unknown, prefix = ''): Map<string, unknown> {
  const out = new Map<string, unknown>();
  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      for (const [path, leaf] of leaves(child, prefix ? `${prefix}.${key}` : key)) out.set(path, leaf);
    }
  } else {
    out.set(prefix, value);
  }
  return out;
}

test('English is the default language and is served at the root', () => {
  assert.equal(defaultLang, 'en');
  assert.equal(homePaths.en, '/');
  assert.equal(homePaths.fr, '/fr/');
});

test('every language has exactly the same keys as English', () => {
  const reference = [...leaves(ui.en).keys()].sort();
  for (const lang of Object.keys(languages) as (keyof typeof languages)[]) {
    assert.deepEqual([...leaves(ui[lang]).keys()].sort(), reference, `keys differ in "${lang}"`);
  }
});

test('no translation is empty', () => {
  for (const [lang, dict] of Object.entries(ui)) {
    for (const [path, value] of leaves(dict)) {
      if (typeof value === 'string') assert.notEqual(value.trim(), '', `${lang}.${path} is empty`);
    }
  }
});

test('the slogans stay in English in every language', () => {
  for (const dict of Object.values(ui)) {
    assert.deepEqual(
      dict.hero.words.map(w => w.word),
      ['Lead.', 'Build.', 'Scale.']
    );
    assert.equal(dict.contact.title, "Let's build.");
  }
});

test('stat values are identical across languages', () => {
  assert.deepEqual(
    ui.fr.hero.stats.map(s => s.value),
    ui.en.hero.stats.map(s => s.value)
  );
});

test('meta descriptions fit in a search result snippet', () => {
  for (const [lang, dict] of Object.entries(ui)) {
    assert.ok(dict.meta.description.length <= 160, `${lang} meta description is too long`);
  }
});
