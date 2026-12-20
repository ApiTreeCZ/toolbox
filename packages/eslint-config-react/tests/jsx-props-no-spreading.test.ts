import { RuleTester } from 'eslint';
import { afterAll, describe, it } from 'vitest';

import { jsxPropsNoSpreading } from '../src/plugin/jsx-props-no-spreading.js';

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;

const ruleTester = new RuleTester({
  languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
});

const errors = [{ messageId: 'noSpreading' }];

ruleTester.run('jsx-props-no-spreading', jsxPropsNoSpreading, {
  valid: [
    { code: '<Button label={label} onClick={onClick} />' },
    { code: '<div className={className} />' },
    { code: '<FormattedMessage {...messages.title} />', options: [{ exceptions: ['FormattedMessage'] }] },
    { code: '<Intl.Message {...message} />', options: [{ exceptions: ['Intl.Message'] }] },
  ],
  invalid: [
    { code: '<Button {...props} />', errors },
    { code: '<div {...props} />', errors },
    { code: '<Intl.Message {...message} />', errors },
    { code: '<svg:path {...props} />', errors },
    { code: '<Button {...props} />', options: [{ exceptions: ['FormattedMessage'] }], errors },
    { code: '<Button {...first} {...second} />', errors: [...errors, ...errors] },
  ],
});
