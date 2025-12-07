// .eslintrc.cjs
module.exports = {
  root: true,
  env: {
    browser: true,
    es2024: true,
    node: true,
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2024,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
    // если захотите type-aware rules (медленнее) — добавьте "project": "./tsconfig.json"
  },
  plugins: ['@typescript-eslint', 'react', 'react-hooks', 'prettier'],
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'plugin:prettier/recommended'
  ],
  rules: {
    'prettier/prettier': 'error',                     // форматирование — как ошибка ESLint
    'react/react-in-jsx-scope': 'off',                // не нужен с современным React
    'react/prop-types': 'off',                        // мы используем TS
    '@typescript-eslint/explicit-module-boundary-types': 'off', // не заставляем писать типы везде
    '@typescript-eslint/no-explicit-any': 'warn',     // any — не запрет, но предупреждение
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
  },
  settings: {
    react: { version: 'detect' }
  }
};
