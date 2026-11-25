# @isc2-chapter-spain/ui

Status: **Tokens milestone in progress. Brand pending sign-off.** Semantic colors, type, radius, and spacing alias the primitive scales onto shadcn CSS variables. Extension pairs `success`, `warning`, and `info` are registered. `primitive.color.brand.500` is PDF `#3f8e44` and is provisional. `.dark` is a stub. Pull requests and pushes to `main` must pass the lint, test, security, and tokens gate.

Private design system for [ISC2 Chapter Spain](https://www.isc2chapter-spain.com). The catalog is served at `/ds`. Nothing in this repo is published to npm.

What exists today is a workspace seed: the package name resolves, Tailwind is ready for shadcn CSS variables, and Storybook can boot. No components are exported. Primitive tokens live in `tokens/primitive`. Semantic tokens in `tokens/semantic` alias them. Extension status pairs live in `tokens/extension`. Brand sign-off is still open, and dark aliases are not.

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

`.github/workflows/pr-gate.yml` runs on pull requests and on pushes to `main`. The jobs are `lint`, `test`, `security`, and `tokens`.

| Job        | Local command                   | Fails when                                                                                 |
| ---------- | ------------------------------- | ------------------------------------------------------------------------------------------ |
| `lint`     | `pnpm lint`                     | Biome reports a warning or an error                                                        |
| `test`     | `pnpm test`                     | The workspace package check fails                                                          |
| `security` | `pnpm audit --audit-level high` | A high or critical advisory is present                                                     |
| `tokens`   | `pnpm tokens:check`             | The token tree, an alias, or the theme emit fails, or the broken-alias fixture is accepted |

`pnpm format` writes Biome fixes. Formatting is part of `pnpm lint`, so an unformatted file fails the gate.

Moderate advisories do not fail `security`. The recurring dependency scan is separate and is described in Daily scan.

This private repository cannot enable GitHub rulesets on the current plan, so the checks are reported on the pull request and are not a platform-enforced required status. Treat a red gate as a failed review.

## Daily scan

`.github/workflows/daily-vulnerability-scan.yml` is not a merge gate. GitHub runs the `dependency-audit` job every day at 06:15 UTC from `main`. Start it by hand with:

```bash
gh workflow run daily-vulnerability-scan.yml --ref main
```

The job writes `audit-report.json`, keeps that artifact for 14 days, and fails when `pnpm audit --audit-level high` finds a high or critical advisory. Moderate findings stay in the report and do not fail the job. The same command is the local check.

This repository has no SAST tool, and GitHub code scanning is not available on the current private plan, so the scan covers dependency advisories only.

## Storybook

```bash
pnpm storybook
```

Storybook runs at [http://localhost:6006](http://localhost:6006) and loads stories from `packages/ui/src`. `pnpm storybook` builds the token CSS first. Stories today are `Status/Seed` and `Tokens/Extension`. To build the static catalog:

```bash
pnpm storybook:build
```

## Package

`@isc2-chapter-spain/ui` is a private workspace package (`packages/ui`). Its public entry exports `packageName` only.

```ts
import { packageName } from "@isc2-chapter-spain/ui";
```

Tailwind is shadcn-ready: `packages/ui/components.json` sets `tailwind.cssVariables` to `true`, style `base-nova`, and base color `neutral`. Those are CLI defaults, not brand decisions. `packages/ui/src/styles/globals.css` imports Tailwind and does not define color values.

## Brand

The audit is [docs/brand-audit.md](docs/brand-audit.md). It is not a sign-off. [#93](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/93) is still open.

## Sources

- [ISC2 Brand Guidelines](https://www.isc2.org/-/media/Project/ISC2/Main/Media/policies/ISC2-Brand-Guidelines_v7_82023.pdf) (cover: Version 8, August 2023)
- [isc2.org](https://www.isc2.org/)
- [isc2chapter-spain.com](https://www.isc2chapter-spain.com)
- [Newsletter pages](https://www.isc2chapter-spain.com/newsletter/2024/numero-4) on that site

PDF ISC2 Green is `#3f8e44`. The chapter site theme is `#006852`. Those values are not merged. See [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94).

## Proposed shadcn preset

Proposal only: `style` `new-york`, `baseColor` `neutral`, `cssVariables` `true`. `primary` stays unset until the green conflict is resolved. The seed file still says `base-nova`, which was the CLI default, not this proposal.

## Tokens

`pnpm tokens:check` is the local token gate. It validates every JSON document under `tokens/` except `schema/` and `fixtures/` against the vendored DTCG 2025.10 schema (`tokens/schema/format.json`), resolves `{group.token}` aliases, and writes `packages/ui/dist/tokens.theme.css`. `tokens/fixtures/valid-minimal.yaml` must pass. `tokens/fixtures/valid-alias.json` must emit `--color-ink`. The other files in `tokens/fixtures` must be rejected, including a broken alias, a circular alias, a type mismatch, and a color value whose `$type` is only inherited from its group.

```bash
pnpm tokens:validate
pnpm tokens:build
pnpm tokens:check
```

Shipped primitive paths:

| Path                                                   | What it is                                                                                                                                                                                                        |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `primitive.color.brand.50` … `950`                     | Step `500` is PDF ISC2 Green `#3f8e44`, provisional ([#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94)). Other steps are OKLCH derivations of that hex. Chapter `#006852` is not a step. |
| `primitive.color.neutral.50` … `950`                   | Tailwind CSS v3.4.17 `neutral`, the shadcn `baseColor`. PDF ISC2 Gray `#EBEBEB` is not a step.                                                                                                                    |
| `primitive.color.green`, `amber`, `red`, `blue`        | The same Tailwind scales, for a later extension. They are not PDF Lime, Marigold, Cornflower, or Cobalt.                                                                                                          |
| `primitive.color.white`, `primitive.color.black`       | `#ffffff` and PDF Rich Black `#000000`.                                                                                                                                                                           |
| `primitive.space.1` … `24`                             | Integer keys from the Tailwind spacing scale. The guidelines print no spacing scale.                                                                                                                              |
| `primitive.font.family.sans`                           | PDF stack: Open Sans, Arial. Lato and Roboto stay in [#103](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/103).                                                                                |
| `primitive.font.family.mono`                           | Tailwind's default monospace stack. The guidelines name no monospace face.                                                                                                                                        |
| `primitive.font.size.xs` … `4xl`                       | Tailwind text sizes. The guidelines print no type scale.                                                                                                                                                          |
| `primitive.font.weight.regular`, `bold`                | PDF Regular `400` and Bold `700`.                                                                                                                                                                                 |
| `primitive.font.lineHeight.tight`, `normal`, `relaxed` | Unitless defaults. The guidelines print no line-height.                                                                                                                                                           |
| `primitive.radius.base`                                | `0.5rem`. One base. The guidelines print no radius.                                                                                                                                                               |
| `primitive.duration.fast`, `base`, `slow`              | `150ms`, `300ms`, `500ms`. The guidelines print no motion.                                                                                                                                                        |
| `primitive.easing.linear`, `in`, `out`, `in-out`       | Tailwind's default easings.                                                                                                                                                                                       |

`:root` has one custom property per token, plus the shadcn names (`--primary`, `--foreground`, `--radius`, `--font-sans`, `--spacing`). `@theme inline` points Tailwind at those names. `.dark` is emitted and sets nothing: [#95](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/95) is open. Components do not import tokens.

`bg-primary` uses `--color-primary`, which is `var(--primary)`, which aliases `primitive.color.brand.500` (`#3f8e44`). `text-primary-foreground` is black. White on that green is 4.07:1, large text only. Black on it is 5.16:1. `bg-destructive` is `primitive.color.red.600` (`#dc2626`); the current shadcn destructive button uses `text-white` on that fill, at 4.83:1. `text-foreground` uses `--color-foreground`.

| Token                                       | CSS variable                   | Utility                           |
| ------------------------------------------- | ------------------------------ | --------------------------------- |
| `semantic.color.background`                 | `--background`                 | `bg-background`                   |
| `semantic.color.foreground`                 | `--foreground`                 | `text-foreground`                 |
| `semantic.color.card`                       | `--card`                       | `bg-card`                         |
| `semantic.color.card-foreground`            | `--card-foreground`            | `text-card-foreground`            |
| `semantic.color.popover`                    | `--popover`                    | `bg-popover`                      |
| `semantic.color.popover-foreground`         | `--popover-foreground`         | `text-popover-foreground`         |
| `semantic.color.primary`                    | `--primary`                    | `bg-primary`                      |
| `semantic.color.primary-foreground`         | `--primary-foreground`         | `text-primary-foreground`         |
| `semantic.color.secondary`                  | `--secondary`                  | `bg-secondary`                    |
| `semantic.color.secondary-foreground`       | `--secondary-foreground`       | `text-secondary-foreground`       |
| `semantic.color.muted`                      | `--muted`                      | `bg-muted`                        |
| `semantic.color.muted-foreground`           | `--muted-foreground`           | `text-muted-foreground`           |
| `semantic.color.accent`                     | `--accent`                     | `bg-accent`                       |
| `semantic.color.accent-foreground`          | `--accent-foreground`          | `text-accent-foreground`          |
| `semantic.color.destructive`                | `--destructive`                | `bg-destructive`                  |
| `semantic.color.border`                     | `--border`                     | `border-border`                   |
| `semantic.color.input`                      | `--input`                      | `border-input`                    |
| `semantic.color.ring`                       | `--ring`                       | `ring-ring`                       |
| `semantic.color.chart-1`                    | `--chart-1`                    | `bg-chart-1`                      |
| `semantic.color.chart-2`                    | `--chart-2`                    | `bg-chart-2`                      |
| `semantic.color.chart-3`                    | `--chart-3`                    | `bg-chart-3`                      |
| `semantic.color.chart-4`                    | `--chart-4`                    | `bg-chart-4`                      |
| `semantic.color.chart-5`                    | `--chart-5`                    | `bg-chart-5`                      |
| `semantic.color.sidebar`                    | `--sidebar`                    | `bg-sidebar`                      |
| `semantic.color.sidebar-foreground`         | `--sidebar-foreground`         | `text-sidebar-foreground`         |
| `semantic.color.sidebar-primary`            | `--sidebar-primary`            | `bg-sidebar-primary`              |
| `semantic.color.sidebar-primary-foreground` | `--sidebar-primary-foreground` | `text-sidebar-primary-foreground` |
| `semantic.color.sidebar-accent`             | `--sidebar-accent`             | `bg-sidebar-accent`               |
| `semantic.color.sidebar-accent-foreground`  | `--sidebar-accent-foreground`  | `text-sidebar-accent-foreground`  |
| `semantic.color.sidebar-border`             | `--sidebar-border`             | `border-sidebar-border`           |
| `semantic.color.sidebar-ring`               | `--sidebar-ring`               | `ring-sidebar-ring`               |
| `semantic.font.sans`                        | `--font-sans`                  | `font-sans`                       |
| `semantic.font.mono`                        | `--font-mono`                  | `font-mono`                       |
| `semantic.radius`                           | `--radius`                     | `rounded-lg`                      |
| `semantic.radius` calc, not a source token  | `--radius-sm`                  | `rounded-sm`                      |
| `semantic.radius` calc, not a source token  | `--radius-md`                  | `rounded-md`                      |
| `semantic.radius` calc, not a source token  | `--radius-xl`                  | `rounded-xl`                      |
| `semantic.spacing`                          | `--spacing`                    | `p-4` is four times this unit     |

`muted-foreground` is `primitive.color.neutral.500`. On white that is 4.74:1. On `muted` (`neutral.100`) it is 4.35:1, so it is not a body-text pair. Focus styling uses `ring` only.

## Extension

Status pairs use the same `name` / `name-foreground` pattern. They alias primitive green, amber, and blue. They are not PDF Lime `#9AC23C`, Marigold `#ECC623`, or Cornflower `#5466AE`. `.dark` does not override them, so a dark page currently shows the same pairs. [#95](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/95) is still open.

| Token                                | CSS variable           | Utility                   | Pair                                                      |
| ------------------------------------ | ---------------------- | ------------------------- | --------------------------------------------------------- |
| `extension.color.success`            | `--success`            | `bg-success`              | `primitive.color.green.800` `#166534`, white text, 7.13:1 |
| `extension.color.success-foreground` | `--success-foreground` | `text-success-foreground` | `primitive.color.white`                                   |
| `extension.color.warning`            | `--warning`            | `bg-warning`              | `primitive.color.amber.600` `#d97706`, black text, 6.59:1 |
| `extension.color.warning-foreground` | `--warning-foreground` | `text-warning-foreground` | `primitive.color.black`                                   |
| `extension.color.info`               | `--info`               | `bg-info`                 | `primitive.color.blue.700` `#1d4ed8`, white text, 6.70:1  |
| `extension.color.info-foreground`    | `--info-foreground`    | `text-info-foreground`    | `primitive.color.white`                                   |

`Tokens/Extension` in Storybook paints the three fills.

## Components

None. These folders are stubs:

- `packages/ui/src/components/particles`
- `packages/ui/src/components/atoms`
- `packages/ui/src/components/molecules`
- `packages/ui/src/components/organisms`
- `packages/ui/src/components/templates`
- `packages/ui/src/components/pages`
