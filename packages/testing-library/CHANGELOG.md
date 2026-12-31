# @apitree.cz/testing-library

## 1.0.6

### Patch Changes

- fa6e4f6: Updated dependency `jsdom` to `^29.0.0 || ^30.0.0 || ^31.0.0`.
- 92d33b2: Updated dependency `@testing-library/jest-dom` to `^8.0.0`.

## 1.0.5

### Patch Changes

- 07efbd3: Updated dependency `vitest` to `^4.0.0 || ^5.0.0`.
  Updated dependency `@vitest/coverage-v8` to `^4.0.15 || ^5.0.0`.
  Updated dependency `@vitest/ui` to `^5.0.0`.
- 7a3a25b: Upgraded dependencies to their latest compatible versions (ESLint 9 and TypeScript 6 lines are kept).
  Updated dependency `eslint-plugin-formatjs` to `^8.1.1`.
  Updated dependency `unplugin-swc` to `^2.0.0`.

## 1.0.4

### Patch Changes

- e9c5e77: Bump deps
- 68de57c: Updated dependency `@testing-library/jest-dom` to `^7.0.0`.
- 20d9c58: Updated dependency `jsdom` to `^29.0.0 || ^30.0.0`.

## 1.0.3

### Patch Changes

- 3b7669f: Bump deps

## 1.0.2

### Patch Changes

- 5d3165e: Bump deps

## 1.0.1

### Patch Changes

- a1569f3: Bump deps

## 1.0.0

### Major Changes

- e065c16: 🎉 Release v1

## 0.8.10

### Patch Changes

- 36b5021: Bump deps

## 0.8.9

### Patch Changes

- 4b5e19a: Bump deps

## 0.8.8

### Patch Changes

- d698c58: Bump deps

## 0.8.7

### Patch Changes

- 4c4bdd0: chore(deps): upgrade dependencies to latest versions and bump TypeScript to v6.

## 0.8.6

### Patch Changes

- 7936531: Update dependencies: commander 14.0.3, @commitlint/\* 20.4.1, turbo 2.8.3, typescript-eslint 8.54.0, @next/eslint-plugin-next 16.1.6, eslint-plugin-storybook 10.2.6, jsdom 28.0.0, react 19.2.4, and other minor updates

## 0.8.5

### Patch Changes

- 8fbb050: Bump deps to latest compatible versions
- da56c03: Update testing library dependencies

## 0.8.4

### Patch Changes

- 93aa1fc: feat: implement Vitest monorepo setup with project-based configuration
  - Added root vitest.config.ts with Vitest Projects support
  - Converted package-level vitest.config.ts to vitest.config.js using defineProject
  - Updated ESLint config to recognize vitest.config.js (previously .ts)
  - Moved vitest dependencies to root (vitest, @vitest/coverage-v8, @vitest/ui)
  - Made @vitest/coverage-v8 an optional peer dependency in vitest-config
  - Removed internal test suite from eslint-config package
  - Updated root lint and format scripts to include .ts files
  - Added test:ui script for interactive Vitest UI

## 0.8.3

### Patch Changes

- 90699c2: Simplify TypeScript configuration structure

  Removed `tsconfig.lib.json` files and consolidated configuration into `tsconfig.json`. The new pattern uses only two config files per package:
  - `tsconfig.json` - Main configuration for type checking (extends from @apitree.cz/ts-config/library)
  - `tsconfig.build.json` - Build configuration (inherits from tsconfig.json)

  Updated package.json scripts to reference `tsconfig.json` instead of `tsconfig.lib.json` for type checking and documentation generation. This is an internal change and does not affect package consumers.

## 0.8.2

### Patch Changes

- 06af938: Bump deps to latest compat

## 0.8.1

### Patch Changes

- a756ef1: Bump deps

## 0.8.0

### Minor Changes

- 066f863: Require `vitest@^4`

## 0.7.7

### Patch Changes

- 9cfe9a3: Upgrade dependencies to latest compatible version

## 0.7.6

### Patch Changes

- 55270e5: Upgrade dependencies to latest versions.

## 0.7.5

### Patch Changes

- c969ba1: Update dependencies to latest compatible versions.

## 0.7.4

### Patch Changes

- 6dcc467: Bump deps to latest.

## 0.7.3

### Patch Changes

- bf64f67: Update dependencies to latest patch.

## 0.7.2

### Patch Changes

- 905769a: Bump dependencies to latest versions.

## 0.7.1

### Patch Changes

- 06693e7: Update all dependencies to their latest version.

## 0.7.0

### Minor Changes

- fcd5cd5: Remove dependency on `@testing-library/user-event`. Our package should not enforce any specific version for `user-event`, it creates unnecessary complexity in the dependency tree.

## 0.6.4

### Patch Changes

- a0b15d9: Add `vitest` to peer deps.
- afc1fba: Update dependencies to latest versions. Include critical security fixes.

## 0.6.3

### Patch Changes

- 70fd0fa: Add link to npm package page.

## 0.6.2

### Patch Changes

- 3fa15b2: Bump pnpm and node.js

## 0.6.1

### Patch Changes

- fb2c1ca: Add package keywords.

## 0.6.0

### Minor Changes

- b14adad: Bump packages

## 0.5.1

### Patch Changes

- 60edd6c: Exclude `src` from npm package.

## 0.5.0

### Minor Changes

- c487799: Simplify peer deps with `pnpm` setup.

### Patch Changes

- e3bc9c4: Add `src` to npm package for sourcemaps resolutions.

## 0.4.0

### Minor Changes

- 5c46be6: BREAKING: Migrate to `react@19` and `vitest@3`.

### Patch Changes

- 5c46be6: Upgrade dependencies to latest version.

## 0.3.1

### Patch Changes

- 98ca41b: Upgrade all dependencies to latest compatible.

## 0.3.0

### Minor Changes

- b8f1877: Migrate to Vitest `v2`.

### Patch Changes

- b8f1877: Update all dependencies to latest compatible versions.

## 0.2.8

### Patch Changes

- 78cdd8f: Update TypeScript to `v5.5`.

## 0.2.7

### Patch Changes

- d46f8fd: Upgrade all dependencies to their latest compatible versions.

## 0.2.6

### Patch Changes

- 7f301b8: Fix `vitest` peer dep version.

## 0.2.5

### Patch Changes

- 0c4450c: Bump dependencies to latest versions.

## 0.2.4

### Patch Changes

- 0ee2f9c: Update dependencies to their latest supported versions.

## 0.2.3

### Patch Changes

- e3848ea: Revert re-exports from `@testing-library` packages.

## 0.2.2

### Patch Changes

- 2f3c656: Re-export everything from `@testing-library` packages.

## 0.2.1

### Patch Changes

- 2f25e1c: Update dependencies to latest versions.

## 0.2.0

### Minor Changes

- a246d10: Require `@testing-library/react` as peer dependency to solve transitive type inference issues with `pnpm` workspaces.

### Patch Changes

- 0c823f9: Pick explicit re-exports from Testing Library.
- 74ebf71: Upgrade all dependencies to their latest versions.

## 0.1.0

### Minor Changes

- 624dac3: 🎉 First release
