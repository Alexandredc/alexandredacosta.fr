module.exports = {
  tabWidth: 2,
  singleQuote: true,
  printWidth: 120,
  useTabs: false,
  semi: true,
  trailingComma: 'none',
  bracketSpacing: true,
  jsxBracketSameLine: true,
  arrowParens: 'avoid',
  parser: 'typescript',
  plugins: [require('prettier-plugin-tailwindcss')]
};
