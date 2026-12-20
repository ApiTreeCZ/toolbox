import type { Linter } from 'eslint';

export const jsx: Linter.RulesRecord = {
  '@stylistic/jsx-self-closing-comp': ['error', { component: true, html: true }], // Enforce self-closing tags for components and HTML elements when they don't have children
  'apitree-react/jsx-props-no-spreading': [
    'error', // Disallow props spreading except for FormattedMessage (convenience for react-intl messages)
    { exceptions: ['FormattedMessage'] },
  ],
  'perfectionist/sort-jsx-props': [
    // Sort props alphabetically, React reserved props (e.g. key, ref) first and callback props last
    'error',
    {
      customGroups: [
        { groupName: 'reserved', elementNamePattern: '^(children|dangerouslySetInnerHTML|key|ref)$' },
        { groupName: 'callback', elementNamePattern: '^on[A-Z]' },
      ],
      groups: ['reserved', 'unknown', 'callback'],
    },
  ],
};
