# @apitree.cz/cli

## 1.0.5

### Patch Changes

- 0a1fb4a: Keep the original validation error as `cause` when `sync-project-references` reports an invalid config.

## 1.0.4

### Patch Changes

- f9e83f2: `sync-project-references` now edits only the `references` property of TS configs (JSONC-aware), keeping comments, trailing commas, key order and formatting. TS configs are written only when their references change. The command now fails with a non-zero exit code when a TS config can't be read or parsed.
- 7a3a25b: Upgraded dependencies to their latest compatible versions (ESLint 9 and TypeScript 6 lines are kept).
  Updated dependency `eslint-plugin-formatjs` to `^8.1.1`.
  Updated dependency `unplugin-swc` to `^2.0.0`.

## 1.0.3

### Patch Changes

- e9c5e77: Bump deps
- 187144f: Updated dependency `execa` to `^10.0.0`.
- Updated dependencies [e9c5e77]
  - @apitree.cz/ts-utils@1.0.3

## 1.0.2

### Patch Changes

- 3b7669f: Bump deps
- Updated dependencies [3b7669f]
  - @apitree.cz/ts-utils@1.0.2

## 1.0.1

### Patch Changes

- 5d3165e: Bump deps
- Updated dependencies [5d3165e]
  - @apitree.cz/ts-utils@1.0.1

## 1.0.0

### Major Changes

- e065c16: 🎉 Release v1

### Patch Changes

- Updated dependencies [e065c16]
  - @apitree.cz/ts-utils@1.0.0

## 0.6.1

### Patch Changes

- 4b5e19a: Bump deps

## 0.6.0

### Minor Changes

- 4c4bdd0: chore(deps): upgrade dependencies to latest versions and bump TypeScript to v6.

### Patch Changes

- Updated dependencies [4c4bdd0]
  - @apitree.cz/ts-utils@0.2.6

## 0.5.3

### Patch Changes

- 7936531: Update dependencies: commander 14.0.3, @commitlint/\* 20.4.1, turbo 2.8.3, typescript-eslint 8.54.0, @next/eslint-plugin-next 16.1.6, eslint-plugin-storybook 10.2.6, jsdom 28.0.0, react 19.2.4, and other minor updates

## 0.5.2

### Patch Changes

- b447b50: Updated dependency `zod` to `^4.0.0`.

## 0.5.1

### Patch Changes

- 8fbb050: Bump deps to latest compatible versions
- Updated dependencies [8fbb050]
  - @apitree.cz/ts-utils@0.2.5

## 0.5.0

### Minor Changes

- 90699c2: Remove `lib` configuration option from sync-project-references

  The `lib` property has been removed from the `SyncProjectReferencesTsConfigs` interface and default configuration. This option was never actually used by the CLI and has been deprecated in favor of a simpler two-config pattern (tsconfig.json and tsconfig.build.json).

  If you have custom configuration that references `tsConfigs.lib`, you can safely remove it as it had no effect.

### Patch Changes

- Updated dependencies [90699c2]
  - @apitree.cz/ts-utils@0.2.4

## 0.4.13

### Patch Changes

- 06af938: Bump deps to latest compat

## 0.4.12

### Patch Changes

- 9cfe9a3: Upgrade dependencies to latest compatible version

## 0.4.11

### Patch Changes

- 2193709: Sync references for `tsconfig.lib.json` too.
- 661d264: Run hooks with `execa` and auto-detected package manager.

## 0.4.10

### Patch Changes

- c969ba1: Update dependencies to latest compatible versions.

## 0.4.9

### Patch Changes

- 6dcc467: Bump deps to latest.

## 0.4.8

### Patch Changes

- bf64f67: Update dependencies to latest patch.

## 0.4.7

### Patch Changes

- 905769a: Bump dependencies to latest versions.

## 0.4.6

### Patch Changes

- 06693e7: Update all dependencies to their latest version.

## 0.4.5

### Patch Changes

- afc1fba: Update dependencies to latest versions. Include critical security fixes.

## 0.4.4

### Patch Changes

- 70fd0fa: Add link to npm package page.
- Updated dependencies [70fd0fa]
  - @apitree.cz/ts-utils@0.2.3

## 0.4.3

### Patch Changes

- 3fa15b2: Bump pnpm and node.js
- Updated dependencies [3fa15b2]
  - @apitree.cz/ts-utils@0.2.2

## 0.4.2

### Patch Changes

- 67f8f37: Bump package.

## 0.4.1

### Patch Changes

- fb2c1ca: Add package keywords.
- Updated dependencies [fb2c1ca]
  - @apitree.cz/ts-utils@0.2.1

## 0.4.0

### Minor Changes

- b14adad: Bump packages

### Patch Changes

- Updated dependencies [b14adad]
  - @apitree.cz/ts-utils@0.2.0

## 0.3.2

### Patch Changes

- 60edd6c: Exclude `src` from npm package.
  - @apitree.cz/ts-utils@0.1.6

## 0.3.1

### Patch Changes

- e3bc9c4: Add `src` to npm package for sourcemaps resolutions.
- Updated dependencies [e3bc9c4]
  - @apitree.cz/ts-utils@0.1.6

## 0.3.0

### Minor Changes

- 9d318b9: BREAKING: Drop CJS configs support completely.

### Patch Changes

- 5c46be6: Upgrade dependencies to latest version.
- Updated dependencies [5c46be6]
  - @apitree.cz/ts-utils@0.1.5

## 0.2.7

### Patch Changes

- 98ca41b: Upgrade all dependencies to latest compatible.
- Updated dependencies [98ca41b]
  - @apitree.cz/ts-utils@0.1.4

## 0.2.6

### Patch Changes

- b8f1877: Update all dependencies to latest compatible versions.
- Updated dependencies [b8f1877]
  - @apitree.cz/ts-utils@0.1.3

## 0.2.5

### Patch Changes

- 78cdd8f: Update TypeScript to `v5.5`.
- Updated dependencies [78cdd8f]
  - @apitree.cz/ts-utils@0.1.2

## 0.2.4

### Patch Changes

- d46f8fd: Upgrade all dependencies to their latest compatible versions.
  - @apitree.cz/ts-utils@0.1.1

## 0.2.3

### Patch Changes

- 0ee2f9c: Update dependencies to their latest supported versions.
- Updated dependencies [0ee2f9c]
  - @apitree.cz/ts-utils@0.1.1

## 0.2.2

### Patch Changes

- c511e86: Normalize TS config references paths to use forward slashes on all platforms.
- a982655: Replace CLRF with LF when writing to TS config.

## 0.2.1

### Patch Changes

- 750be6d: Resolve CJS or ESM config based on reference target

## 0.2.0

### Minor Changes

- cc5458c: Refactor workspaces traversing with `@manypkg` tools. Remove obsolete config props.

## 0.1.2

### Patch Changes

- d8c33e6: Refactor build configs utils.
- e4c7d25: Use top-level await in entry point.

## 0.1.1

### Patch Changes

- 6729630: Add config validation with zod.
- 0a53d08: Parse `config` option correctly and handle errors with output to user.

## 0.1.0

### Minor Changes

- 237704c: Add CLI for ApiTree projects with `sync-project-references` as the first available command.

### Patch Changes

- Updated dependencies [4afb532]
  - @apitree.cz/ts-utils@0.1.0
