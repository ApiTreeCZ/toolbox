import type { Linter } from 'eslint';
import { configs } from 'eslint-plugin-storybook';

export const config = [
  configs['flat/recommended'],
  {
    files: ['**/*.stories.@(ts|tsx|js|jsx|mjs|cjs)', '**/*.story.@(ts|tsx|js|jsx|mjs|cjs)'],
    rules: {
      '@eslint-react/rules-of-hooks': 'off', // Allow hooks in render functions of stories (the plugin itself turns off only `react-hooks/rules-of-hooks`)
    },
  },
  {
    files: ['**/.storybook/**/*', '**/storybook/**/*'],
    rules: {
      'apitree-react/jsx-props-no-spreading': 'off', // Allow spreading props in Storybook app
      'unicorn/prefer-module': 'off', // https://github.com/storybookjs/storybook/issues/26291
    },
  },
] as Linter.Config[];
