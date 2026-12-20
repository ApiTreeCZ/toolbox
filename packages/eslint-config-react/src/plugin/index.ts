import type { ESLint } from 'eslint';

import { jsxPropsNoSpreading } from './jsx-props-no-spreading.js';

/**
 * Rules of the React preset that no maintained plugin provides.
 */
export const plugin: ESLint.Plugin = {
  meta: { name: '@apitree.cz/eslint-config-react' },
  rules: { 'jsx-props-no-spreading': jsxPropsNoSpreading },
};
