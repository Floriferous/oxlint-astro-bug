import { defineConfig } from 'oxlint';

export default defineConfig({
  categories: {
    correctness: 'error',
    nursery: 'off',
    pedantic: 'error',
    perf: 'error',
    restriction: 'error',
    style: 'error',
    suspicious: 'error',
  },
  env: {
    browser: true,
    es6: true,
    node: true,
  },
  globals: {
    Astro: 'readonly',
  },
  ignorePatterns: [
    '.git/**',
    '**/.git/**',
    'node_modules/**',
    '**/node_modules/**',
    '.astro/**',
    '**/.astro/**',
    '.turbo/**',
    '**/.turbo/**',
    'dist/**',
    '**/dist/**',
    'playwright-report/**',
    '**/playwright-report/**',
    'test-results/**',
    '**/test-results/**',
    'blob-report/**',
    '**/blob-report/**',
    'packages/e2e/playwright/.auth/**',
    '**/packages/e2e/playwright/.auth/**',
  ],
  overrides: [
    {
      files: ['**/*.astro'],
      rules: {
        'import/no-unassigned-import': 'off',
      },
    },
  ],
  rules: {
    // Too many edge cases (like 0), make this rule unbearable
    'eslint/no-magic-numbers': 'off',
    // Ternaries improve readability in declarative config-style code.
    'eslint/no-ternary': 'off',
    // Async/await is idiomatic for Playwright and Astro code in this repo.
    'oxc/no-async-await': 'off',
    // We prefer TypeScript return type inference for less noisy code.
    'typescript/explicit-function-return-type': 'off',
    // This conflicts with Playwright fixture parameter inference and adds boilerplate.
    'typescript/prefer-readonly-parameter-types': 'off',
  },
});
