import type { Linter } from 'eslint';

export const unicorn: Linter.RulesRecord = {
  'unicorn/filename-case': ['error', { case: 'kebabCase', checkDirectories: false }], // Enforce kebab-case for filenames (not directories, e.g. Next.js route segments)
  'unicorn/no-array-callback-reference': 'off', // Allow array callbacks to use the array reference
  'unicorn/no-nested-ternary': 'off', // We use ESLint's `no-nested-ternary` rule instead
  'unicorn/no-null': 'off', // Allow null values
  'unicorn/name-replacements': [
    // Disallow abbreviations where they are not helpful
    'error',
    {
      replacements: {
        args: {
          arguments: false,
        },
        dev: {
          developer: false,
          development: false,
        },
        doc: {
          documentation: false,
          document: false,
        },
        docs: {
          documentation: false,
          documents: false,
        },
        fn: {
          function: false,
        },
        param: {
          parameter: false,
        },
        params: {
          parameters: false,
        },
        prop: {
          property: false,
        },
        props: {
          properties: false,
        },
        ref: {
          reference: false,
        },
        refs: {
          references: false,
        },
        util: {
          utility: false,
        },
        utils: {
          utilities: false,
        },
      },
    },
  ],
};
