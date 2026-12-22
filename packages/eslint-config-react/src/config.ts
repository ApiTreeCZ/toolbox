import { typescript as baseTypeScriptRules, tests as baseTestsRules } from '@apitree.cz/eslint-config/rules';
import eslintReact from '@eslint-react/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import vitest from '@vitest/eslint-plugin';
import type { Linter } from 'eslint';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import formatjs from 'eslint-plugin-formatjs';
import jestDom from 'eslint-plugin-jest-dom';
import * as mdx from 'eslint-plugin-mdx';
import perfectionist from 'eslint-plugin-perfectionist';
import globals from 'globals';

import { plugin } from './plugin/index.js';
import * as rules from './rules/index.js';

export const config = defineConfig(
  {
    files: ['**/*.{mdx,ts,tsx}'],
    extends: [eslintReact.configs['recommended-typescript']],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      'apitree-react': plugin,
      // Names of our own, ESLint refuses to load a project's own copy of these plugins under the same name
      'apitree-perfectionist': perfectionist,
      'apitree-stylistic': stylistic,
    },
    rules: { ...rules.common, ...rules.hooks, ...rules.jsx },
  },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { formatjs },
    rules: { ...baseTypeScriptRules, ...rules.formatjs, ...rules.typed },
  },
  {
    files: [
      '**/*.style.ts',
      '**/*.style.tsx',
      '**/*.styles.ts',
      '**/*.styles.tsx',
      '**/style.ts',
      '**/styles.ts',
      '**/styles.tsx',
      '**/styles/*.ts',
      '**/styles/*.tsx',
    ],
    rules: rules.styles,
  },
  {
    files: ['**/*.spec.tsx', '**/*.test.tsx', '**/*.tests.tsx', '**/test/**/*.tsx', '**/tests/**/*.tsx'],
    ...jestDom.configs['flat/recommended'],
  },
  {
    files: [
      '**/*.spec.tsx',
      '**/*.stories.tsx',
      '**/*.test.tsx',
      '**/*.tests.tsx',
      '**/mock/**/*.tsx',
      '**/mocks/**/*.tsx',
      '**/stories/**/*.tsx',
      '**/test/**/*.tsx',
      '**/tests/**/*.tsx',
    ],
    plugins: { vitest },
    rules: { ...vitest.configs.recommended.rules, ...baseTestsRules, ...rules.tests },
  },
  {
    files: ['**/*.mdx'],
    languageOptions: mdx.configs.flat.languageOptions as Linter.LanguageOptions,
    plugins: { mdx },
    processor: mdx.createRemarkProcessor({ lintCodeBlocks: true }),
    rules: { ...mdx.configs.flat.rules },
  },
  {
    ...mdx.configs.flatCodeBlocks,
    files: ['**/*.mdx/*'],
  },
  prettier,
);
