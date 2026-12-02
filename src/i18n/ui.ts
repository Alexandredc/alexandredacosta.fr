export const languages = { en: 'English', fr: 'Français' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** Locale-specific paths of the home page. */
export const homePaths: Record<Lang, string> = { en: '/', fr: '/fr/' };

/** Open Graph locales. */
export const ogLocales: Record<Lang, string> = { en: 'en_US', fr: 'fr_FR' };

const en = {
  meta: {
    title: 'Alexandre Da Costa — Senior Engineering Manager & Principal Engineer',
    description:
      'Senior Engineering Manager & Principal Engineer in Bordeaux. I lead engineering teams and shape the technical vision of their platforms.',
    ogAlt: 'Alexandre Da Costa — Lead. Build. Scale.'
  },
  nav: {
    skip: 'Skip to content',
    label: 'Main navigation',
    home: 'Alexandre Da Costa, home',
    language: 'Language',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    contact: 'Contact'
  },
  hero: {
    photoAlt: 'Portrait of Alexandre Da Costa',
    role: 'Senior Engineering Manager & Principal Engineer',
    words: [
      { word: 'Lead.', caption: 'Teams' },
      { word: 'Build.', caption: 'Products' },
      { word: 'Scale.', caption: 'Platforms' }
    ],
    lead: 'I lead engineering teams and shape the technical vision of their platforms. Two roles, one standard: clarity, autonomy, longevity.',
    primary: "Let's talk",
    secondary: 'My approach',
    statsLabel: 'Key figures',
    stats: [
      { value: 20, label: 'years of experience' },
      { value: 30, label: 'engineers managed' },
      { value: 50, label: 'hires led' },
      { value: 10, label: 'platforms shipped to production' }
    ]
  },
  roles: {
    eyebrow: 'Two roles',
    title: 'From hiring to deployment, and everything in between.',
    cards: [
      {
        title: 'Senior Engineering Manager',
        text: 'I build teams that build: hiring the right people, setting a clear frame, helping everyone grow.',
        items: [
          { label: 'Hiring & interviews', tag: 'Team' },
          { label: 'Organization & delivery', tag: 'Frame' },
          { label: 'Coaching & growth', tag: 'People' }
        ]
      },
      {
        title: 'Principal Engineer',
        text: 'I design systems that last: a readable technical trajectory, shared standards, decisions we own.',
        items: [
          { label: 'Cloud architecture', tag: 'Vision' },
          { label: 'Standards & trade-offs', tag: 'Quality' },
          { label: 'AI-augmented engineering', tag: 'Future' }
        ]
      }
    ]
  },
  situation: {
    eyebrow: 'Today',
    before: 'I work at ',
    middle: ', a Data & AI consulting firm, and I am on assignment at ',
    after: ', the platform that orchestrates orders across marketplaces, carriers and warehouses.',
    employer: 'Converteo · employer',
    mission: 'Weavenn · assignment'
  },
  projects: {
    eyebrow: 'On the side',
    title: 'Side projects & open source.',
    open: 'Open',
    sideProject: 'Side project',
    openSource: 'Open source',
    teachapp: {
      text: 'Free tools for primary school teachers. No sign-up.',
      label: 'Teachapp — open the website'
    },
    octofeed: {
      text: 'Your tech watch in one focused session, sorted by AI, running locally.',
      label: 'Octofeed — open the project'
    },
    zeroPing: {
      text: 'The GitHub inbox that keeps only what matters.',
      label: 'Zéro Ping — open the project',
      mock: {
        toReview: 'To review',
        done: 'Done · 16 hidden',
        meta: 'acme/api #233 · nadia · 2d',
        summaryTitle: 'AI summary',
        summary: '100 req/min limit per key, one question still open.',
        risk: 'Risk',
        riskValue: 'High',
        effort: 'Effort',
        ready: 'Ready to merge',
        readyValue: 'Not yet',
        expertise: 'Expertise',
        expertiseValue: 'security',
        approve: 'Approve',
        requestChanges: 'Request changes'
      }
    }
  },
  contact: {
    title: "Let's build.",
    text: 'A team to structure, an architecture to challenge, a second opinion to get.',
    linkedin: 'Contact me on LinkedIn',
    github: 'GitHub'
  },
  footer: {
    location: 'Bordeaux',
    social: 'Social networks'
  }
};

export type Dictionary = typeof en;

const fr: Dictionary = {
  meta: {
    title: 'Alexandre Da Costa — Senior Engineering Manager & Principal Engineer',
    description:
      "Senior Engineering Manager & Principal Engineer à Bordeaux. Je dirige des équipes d'ingénierie et je porte la vision technique de leurs plateformes.",
    ogAlt: 'Alexandre Da Costa — Lead. Build. Scale.'
  },
  nav: {
    skip: 'Aller au contenu',
    label: 'Navigation principale',
    home: 'Alexandre Da Costa, accueil',
    language: 'Langue',
    themeToLight: 'Passer en mode clair',
    themeToDark: 'Passer en mode sombre',
    contact: 'Contact'
  },
  hero: {
    photoAlt: "Portrait d'Alexandre Da Costa",
    role: 'Senior Engineering Manager & Principal Engineer',
    words: [
      { word: 'Lead.', caption: 'Les équipes' },
      { word: 'Build.', caption: 'Les produits' },
      { word: 'Scale.', caption: 'Les plateformes' }
    ],
    lead: "Je dirige des équipes d'ingénierie et je porte la vision technique de leurs plateformes. Deux rôles, une même exigence : clarté, autonomie, durée.",
    primary: 'Parlons-en',
    secondary: 'Mon approche',
    statsLabel: 'Chiffres clés',
    stats: [
      { value: 20, label: "ans d'expérience" },
      { value: 30, label: 'ingénieurs encadrés' },
      { value: 50, label: 'recrutements menés' },
      { value: 10, label: 'plateformes mises en production' }
    ]
  },
  roles: {
    eyebrow: 'Deux rôles',
    title: "Du recrutement au déploiement, et tout ce qu'il y a entre les deux.",
    cards: [
      {
        title: 'Senior Engineering Manager',
        text: 'Je construis des équipes qui construisent : recruter les bonnes personnes, poser un cadre clair, faire progresser chacun.',
        items: [
          { label: 'Recrutement & entretiens', tag: 'Équipe' },
          { label: 'Organisation & delivery', tag: 'Cadre' },
          { label: 'Coaching & progression', tag: 'Humain' }
        ]
      },
      {
        title: 'Principal Engineer',
        text: "Je dessine des systèmes qui tiennent : une trajectoire technique lisible, des standards partagés, des choix qu'on assume.",
        items: [
          { label: 'Architecture cloud', tag: 'Vision' },
          { label: 'Standards & arbitrages', tag: 'Qualité' },
          { label: "Ingénierie augmentée par l'IA", tag: 'Futur' }
        ]
      }
    ]
  },
  situation: {
    eyebrow: "Aujourd'hui",
    before: 'Je travaille chez ',
    middle: ', cabinet de conseil Data & IA, et je suis en mission chez ',
    after: ', la plateforme qui orchestre les commandes des marketplaces, transporteurs et entrepôts.',
    employer: 'Converteo · employeur',
    mission: 'Weavenn · mission'
  },
  projects: {
    eyebrow: 'À côté',
    title: 'Side projects & open source.',
    open: 'Ouvrir',
    sideProject: 'Side project',
    openSource: 'Open source',
    teachapp: {
      text: 'Des outils gratuits pour les professeurs des écoles. Sans inscription.',
      label: 'Teachapp — ouvrir le site'
    },
    octofeed: {
      text: "La veille tech en une session focus, triée par l'IA, en local.",
      label: 'Octofeed — ouvrir le projet'
    },
    zeroPing: {
      text: "La boîte de réception GitHub qui ne garde que l'essentiel.",
      label: 'Zéro Ping — ouvrir le projet',
      mock: {
        toReview: 'À reviewer',
        done: 'Traités · 16 masqués',
        meta: 'acme/api #233 · nadia · 2 j',
        summaryTitle: 'Résumé IA',
        summary: 'Limite de 100 req/min par clé, une question reste ouverte.',
        risk: 'Risque',
        riskValue: 'Élevé',
        effort: 'Effort',
        ready: 'Prête à merger',
        readyValue: 'Pas encore',
        expertise: 'Expertise',
        expertiseValue: 'sécurité',
        approve: 'Approuver',
        requestChanges: 'Demander des changements'
      }
    }
  },
  contact: {
    title: "Let's build.",
    text: 'Une équipe à structurer, une architecture à challenger, un avis à prendre.',
    linkedin: 'Me contacter sur LinkedIn',
    github: 'GitHub'
  },
  footer: {
    location: 'Bordeaux',
    social: 'Réseaux sociaux'
  }
};

export const ui: Record<Lang, Dictionary> = { en, fr };

export const links = {
  linkedin: 'https://www.linkedin.com/in/alexandredacosta1',
  github: 'https://github.com/Alexandredc',
  x: 'https://x.com/AlexandreDC94',
  converteo: 'https://converteo.com',
  weavenn: 'https://weavenn.com',
  teachapp: 'https://teachapp.fr',
  octofeed: 'https://alexandredc.github.io/octofeed/',
  zeroPing: 'https://alexandredc.github.io/zero-ping/'
} as const;
