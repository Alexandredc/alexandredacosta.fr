/** @type {import('prettier').Config} */
export default {
  tabWidth: 2,
  singleQuote: true,
  printWidth: 120,
  semi: true,
  trailingComma: 'none',
  arrowParens: 'avoid',
  plugins: ['prettier-plugin-astro'],
  overrides: [{ files: '*.astro', options: { parser: 'astro' } }]
};
