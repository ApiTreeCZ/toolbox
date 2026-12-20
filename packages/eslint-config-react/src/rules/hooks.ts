import type { Linter } from 'eslint';

export const hooks: Linter.RulesRecord = {
  '@eslint-react/exhaustive-deps': 'error', // Disallow missing dependencies in React hooks
  '@eslint-react/rules-of-hooks': 'error', // Enforce rules of hooks
};
