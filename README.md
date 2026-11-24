# @isc2-chapter-spain/ui

Status: **early / Brand audit**. Pull requests and pushes to `main` must pass the lint, test, and security gate.

Private design system for [ISC2 Chapter Spain](https://www.isc2chapter-spain.com). The catalog is served at `/ds`. Nothing in this repo is published to npm.

What exists today is a workspace seed: the package name resolves, Tailwind is ready for shadcn CSS variables, and Storybook can boot. There are no components and no brand color tokens.

## Install

Requires Node.js `>=22.23.4` (see `.nvmrc`) and pnpm `11.18.0`.

```bash
pnpm install
```

`pnpm install` is the install command. There is no `install` package script, because npm and pnpm treat that name as a lifecycle hook.

## Develop

```bash
pnpm develop
```

The Astro app runs at [http://localhost:4321/ds](http://localhost:4321/ds). `base` is `/ds` so the same build can be hosted on the chapter site later.

## Test

```bash
pnpm test
```

The suite is a seed check: `@isc2-chapter-spain/ui` resolves in the workspace. There are no component tests yet.

## How we test

`.github/workflows/pr-gate.yml` runs on pull requests and on pushes to `main`. The jobs are `lint`, `test`, and `security`.

| Job        | Local command                   | Fails when                             |
| ---------- | ------------------------------- | -------------------------------------- |
| `lint`     | `pnpm lint`                     | Biome reports a warning or an error    |
| `test`     | `pnpm test`                     | The workspace package check fails      |
| `security` | `pnpm audit --audit-level high` | A high or critical advisory is present |

`pnpm format` writes Biome fixes. Formatting is part of `pnpm lint`, so an unformatted file fails the gate.

Moderate advisories do not fail `security`. A daily scan is a separate workflow and is not part of this gate.

This private repository cannot enable GitHub rulesets on the current plan, so the checks are reported on the pull request and are not a platform-enforced required status. Treat a red gate as a failed review.

## Storybook

```bash
pnpm storybook
```

Storybook runs at [http://localhost:6006](http://localhost:6006) and loads stories from `packages/ui/src`. The only story is a status page. To build the static catalog:

```bash
pnpm storybook:build
```

## Package

`@isc2-chapter-spain/ui` is a private workspace package (`packages/ui`). Its public entry exports `packageName` only.

```ts
import { packageName } from "@isc2-chapter-spain/ui";
```

Tailwind is shadcn-ready: `packages/ui/components.json` sets `tailwind.cssVariables` to `true`, style `base-nova`, and base color `neutral`. Those are CLI defaults, not brand decisions. `packages/ui/src/styles/globals.css` imports Tailwind and does not define color values.

## Tokens

Not defined. Brand and semantic colors are intentionally absent until the brand audit.

## Components

None. These folders are stubs:

- `packages/ui/src/components/particles`
- `packages/ui/src/components/atoms`
- `packages/ui/src/components/molecules`
- `packages/ui/src/components/organisms`
- `packages/ui/src/components/templates`
- `packages/ui/src/components/pages`
