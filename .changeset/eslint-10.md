---
'@apitree.cz/eslint-config': major
'@apitree.cz/eslint-config-nestjs': major
'@apitree.cz/eslint-config-nextjs': major
'@apitree.cz/eslint-config-react': major
'@apitree.cz/eslint-config-storybook': major
---

Support ESLint 10 (closes #393, #769).

BREAKING:

- Peer dependency `eslint` is `^10.4.0` (ESLint 9 is end-of-life). `@eslint/js` is on `^10.0.1`, so the base preset also reports `no-unassigned-vars`, `no-useless-assignment` and `preserve-caught-error`.
- `eslint-plugin-import` is replaced by [`eslint-plugin-import-x`](https://github.com/un-ts/eslint-plugin-import-x): rename `import/*` rules to `import-x/*` in your configs and `eslint-disable` comments. The TypeScript resolver now runs through `import-x/resolver-next`.
- `eslint-plugin-unicorn` is on `^81`: `unicorn/prevent-abbreviations` was renamed to `unicorn/name-replacements` (same options). `unicorn/filename-case` keeps checking filenames only (`checkDirectories: false`), so Next.js route segments such as `[userId]` stay allowed.
- `eslint-plugin-react` and `eslint-plugin-react-hooks` are replaced by [`@eslint-react/eslint-plugin`](https://github.com/Rel1cx/eslint-react) with its `recommended-typescript` preset (plus the type-checked `no-leaked-conditional-rendering` for `.ts` and `.tsx`). It brings the React Compiler rules (`purity`, `refs`, `static-components`, `set-state-in-effect`, …) along with `rules-of-hooks` and `exhaustive-deps`. Rule mapping:
  - `react/jsx-key` → `@eslint-react/no-missing-key`
  - `react/jsx-no-leaked-render` → `@eslint-react/no-leaked-conditional-rendering`
  - `react/no-danger` → `@eslint-react/dom-no-dangerously-set-innerhtml`
  - `react/no-unstable-nested-components` → `@eslint-react/static-components` (`@eslint-react/no-nested-component-definitions` is off as it cannot allow components passed in props)
  - `react/jsx-sort-props` → `apitree-perfectionist/sort-jsx-props` (reserved props first, `on*` callbacks last)
  - `react/self-closing-comp` → `apitree-stylistic/jsx-self-closing-comp`
  - `react/jsx-props-no-spreading` → `apitree-react/jsx-props-no-spreading` (a rule of this preset, same `exceptions` option)
  - `react-hooks/rules-of-hooks` → `@eslint-react/rules-of-hooks` (off in stories with the Storybook preset, as before)
  - `react-hooks/exhaustive-deps` → `@eslint-react/exhaustive-deps`
  - `perfectionist` and `@stylistic` are registered under the `apitree-*` names above, so they do not clash with a copy your project loads itself
  - dropped without replacement: `react/destructuring-assignment`, `react/function-component-definition`, `react/jsx-filename-extension` (TypeScript already allows JSX in `.tsx` only)
- After upgrading, run `pnpm dedupe` (or your package manager's equivalent) if MDX linting fails with `scopeManager.addGlobals is not a function`: `eslint-mdx` accepts `eslint-scope` 8 and 9, but ESLint 10 needs 9 and an older lockfile may keep 8.
