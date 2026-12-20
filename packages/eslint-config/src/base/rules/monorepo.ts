import type { Linter } from 'eslint';

export const monorepo: Linter.RulesRecord = {
  'import-x/no-extraneous-dependencies': 'off', // Allow importing from monorepo packages
};
