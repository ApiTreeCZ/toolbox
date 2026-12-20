import type { Linter } from 'eslint';

export const typed: Linter.RulesRecord = {
  '@eslint-react/no-leaked-conditional-rendering': 'error', // Avoid rendering leaked values from conditions such as `0 && <Component />` (needs type information)
};
