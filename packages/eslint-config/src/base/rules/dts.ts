import type { Linter } from 'eslint';

export const dts: Linter.RulesRecord = {
  'unicorn/name-replacements': 'off', // Allow abbreviations in TypeScript definitions (often auto-generated)
};
