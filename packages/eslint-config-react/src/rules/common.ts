import type { Linter } from 'eslint';

export const common: Linter.RulesRecord = {
  '@eslint-react/dom-no-dangerously-set-innerhtml': 'error', // Avoid using dangerouslySetInnerHTML
};
