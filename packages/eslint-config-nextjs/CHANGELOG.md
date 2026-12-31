# @apitree.cz/eslint-config-nextjs

## 4.0.0

### Major Changes

- 0a1fb4a: Support ESLint 10 (closes #393, #769).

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

### Patch Changes

- Updated dependencies [0a1fb4a]
  - @apitree.cz/eslint-config@3.0.0
  - @apitree.cz/eslint-config-react@4.0.0

## 3.0.4

### Patch Changes

- 7a3a25b: Upgraded dependencies to their latest compatible versions (ESLint 9 and TypeScript 6 lines are kept).
  Updated dependency `eslint-plugin-formatjs` to `^8.1.1`.
  Updated dependency `unplugin-swc` to `^2.0.0`.
- Updated dependencies [7a3a25b]
  - @apitree.cz/eslint-config@2.2.4
  - @apitree.cz/eslint-config-react@3.0.4

## 3.0.3

### Patch Changes

- e9c5e77: Bump deps
- Updated dependencies [e9c5e77]
  - @apitree.cz/eslint-config-react@3.0.3
  - @apitree.cz/eslint-config@2.2.3

## 3.0.2

### Patch Changes

- 3b7669f: Bump deps
- Updated dependencies [1af5939]
- Updated dependencies [3b7669f]
  - @apitree.cz/eslint-config@2.2.2
  - @apitree.cz/eslint-config-react@3.0.2

## 3.0.1

### Patch Changes

- 5d3165e: Bump deps
- Updated dependencies [5d3165e]
  - @apitree.cz/eslint-config-react@3.0.1
  - @apitree.cz/eslint-config@2.2.1

## 3.0.0

### Patch Changes

- Updated dependencies [0fe4dd6]
  - @apitree.cz/eslint-config@2.2.0
  - @apitree.cz/eslint-config-react@3.0.0

## 2.0.0

### Patch Changes

- Updated dependencies [374fe65]
  - @apitree.cz/eslint-config@2.1.0
  - @apitree.cz/eslint-config-react@2.0.0

## 1.0.1

### Patch Changes

- fc37106: Clean peer deps
- Updated dependencies [fc37106]
  - @apitree.cz/eslint-config-react@1.0.1

## 1.0.0

### Major Changes

- 238398c: Split `@apitree.cz/eslint-config` into technology-specific scoped packages to avoid transitive peer dependency conflicts in non-frontend projects.
- e1142f9: Split eslint-config into dedicated nestjs, nextjs, storybook and react variants to minimaze dependecy bloat via single package

### Patch Changes

- Updated dependencies [238398c]
- Updated dependencies [e1142f9]
  - @apitree.cz/eslint-config@2.0.0
  - @apitree.cz/eslint-config-react@1.0.0
