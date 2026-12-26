# @isc2-chapter-spain/ui

Status: **Tokens shipped. Particles: Stack, Spacer, VisuallyHidden, Skeleton. Atoms: Button, EmailButton, Link, Badge, Separator, Input, Label, Image, Card, CertificationIcon, DropdownMenu, NavigationMenu, RadioGroup, Sheet, Tabs, Textarea, Select, Checkbox. Molecules: ButtonGroup, CheckboxField, ContentCard, EmailNewsList, EmailPostCard, EmailShareRow, EventCard, EventCategoryTabs, InputField, InsightCard, NavDropdown, PromoBar, QuizStep, RadioField, SearchGuidance, SearchField, SelectField, SiteHeaderIconSubmenu, SiteHeaderImageCta, SiteHeaderMenuInfo, SiteHeaderTextSubmenu, SiteSearchForm, TextareaField. Organisms: SiteHeader, SiteHeaderMenu, SiteHeaderMiniCart, SiteHeaderUtilityBar, SiteSearch, SiteFooter, EventsSection, HeroBanner, HomeBanner, MissionSection, InsightsSection, ContactForm, CertificationHeader, CertificationInterestQuiz, EmailBrandedHeader, EmailBrandedFooter, LinkedInPostSingleImage, LinkedInPostCarouselSlide, PdfContentSection, PdfCover. Templates: MarketingPageShell, DocsCatalogShell, EmailNewsletterShell. Pages: HomeDemo, DocsCatalogIndex, NewsletterWebPreview, ContactPageDemo, CertificationQuizDemo, LinkedInPostGallery, PdfSampleDocument.** `@isc2-chapter-spain/ui` is SemVer `0.1.0` with `release_maturity: preprod`. Brand use is permitted for chapter matters ([ADR 0004](docs/adr/0004-isc2-brand-use-permission.md)); token sign-off is still open. `primitive.color.brand.500` is PDF `#3f8e44` and is provisional. Dark theme is deferred to post-0.1; `.dark` is empty. Pull requests and pushes to `main` must pass the lint, test, security, tokens, storybook, a11y, integration, email, linkedin, pdf, exports, and release gate.

Private design system for [ISC2 Chapter Spain](https://www.isc2chapter-spain.com). The catalog is served at `/ds`. `@isc2-chapter-spain/ui` publishes to GitHub Packages on merge to `main` (see [Versioning](#versioning)); it is not published to the public npmjs.org registry.

What exists today is a workspace seed plus the Stack, Spacer, VisuallyHidden, and Skeleton particles, the Button, EmailButton, Link, Badge, Separator, Input, Label, Image, Card, DropdownMenu, NavigationMenu, RadioGroup, Sheet, Tabs, Textarea, Select, Checkbox, CartIcon, and TrashIcon atoms, the ButtonGroup, CheckboxField, ContentCard, EmailNewsList, EmailPostCard, EmailShareRow, EventCard, EventCategoryTabs, InputField, InsightCard, NavDropdown, PromoBar, QuizStep, RadioField, SearchGuidance, SearchField, SelectField, SiteHeaderIconSubmenu, SiteHeaderImageCta, SiteHeaderMenuInfo, SiteHeaderTextSubmenu, SiteSearchForm, and TextareaField molecules, and the SiteHeader, SiteHeaderMenu, SiteHeaderMiniCart, SiteHeaderUtilityBar, SiteSearch, SiteFooter, EventsSection, HeroBanner, HomeBanner, MissionSection, InsightsSection, ContactForm, CertificationHeader, CertificationInterestQuiz, EmailBrandedHeader, EmailBrandedFooter, LinkedInPostSingleImage, LinkedInPostCarouselSlide, PdfContentSection, and PdfCover organisms, and the MarketingPageShell, DocsCatalogShell, and EmailNewsletterShell templates, and the HomeDemo, DocsCatalogIndex, NewsletterWebPreview, ContactPageDemo, CertificationQuizDemo, LinkedInPostGallery, and PdfSampleDocument pages. The package name resolves, Tailwind is ready for shadcn CSS variables, and Storybook can boot. `Stack`, `Spacer`, `VisuallyHidden`, `Skeleton`, `Button`, `EmailButton`, `Link`, `Badge`, `Separator`, `Input`, `Label`, `Image`, `Card`, `CertificationIcon`, `DropdownMenu`, `NavigationMenu`, `RadioGroup`, `Sheet`, `Tabs`, `Textarea`, `Select`, `Checkbox`, `TrashIcon`, `ButtonGroup`, `CheckboxField`, `ContentCard`, `EmailNewsList`, `EmailPostCard`, `EmailShareRow`, `EventCard`, `EventCategoryTabs`, `InputField`, `InsightCard`, `NavDropdown`, `PromoBar`, `QuizStep`, `RadioField`, `SearchGuidance`, `SearchField`, `SelectField`, `SiteSearchForm`, `TextareaField`, `SiteHeaderIconSubmenu`, `SiteHeaderImageCta`, `SiteHeaderMenuInfo`, `SiteHeaderTextSubmenu`, `SiteHeader`, `SiteHeaderMenu`, `SiteHeaderMiniCart`, `SiteHeaderUtilityBar`, `SiteSearch`, `SiteFooter`, `EventsSection`, `HeroBanner`, `HomeBanner`, `MissionSection`, and `InsightsSection`, and `ContactForm`, and `CertificationHeader`, and `CertificationInterestQuiz`, and `EmailBrandedHeader`, and `EmailBrandedFooter`, and `LinkedInPostSingleImage`, and `LinkedInPostCarouselSlide`, and `PdfContentSection`, and `PdfCover`, and `MarketingPageShell`, and `DocsCatalogShell`, and `EmailNewsletterShell`, and `HomeDemo`, and `DocsCatalogIndex`, and `NewsletterWebPreview`, and `ContactPageDemo`, and `CertificationQuizDemo`, and `LinkedInPostGallery`, and `PdfSampleDocument` are the only exported components. Consumers use `semantic.*` and `extension.*` utilities only. Primitives are the source tree. Brand use is permitted for chapter matters; token sign-off is still open, and dark aliases are deferred to post-0.1.

## Install

Node has two separate claims here, and they are not the same number. The floor is `>=22.23.4`: `engines.node` in `package.json` records it because Astro 7 and its integrations declare that minimum. The pin is `24`: `.nvmrc` holds it, and it is the toolchain dev and CI run. `.nvmrc` does not set the floor.

When the running Node is below the floor or is not the pin, switch to the pin:

```bash
nvm install && nvm use
```

`pnpm develop`, `pnpm storybook`, `pnpm storybook:build`, `pnpm test`, and `pnpm build` run `node scripts/node-version.mjs` first. It exits 1 and names the floor, the pin, and that remedy when the running Node is below the floor or is not the pin, and prints nothing on Node `24`.

pnpm `11.18.0` is the package manager.

```bash
pnpm install
```

`pnpm install` is the install command. There is no `install` package script, because npm and pnpm treat that name as a lifecycle hook.

Chapter-site engineers installing `@isc2-chapter-spain/ui` outside this monorepo: see [docs/consumer.md](docs/consumer.md) (private registry auth without embedding tokens, theme CSS imports, `SiteHeader` example, `/ds` demos, es/en copy ownership).

## Develop

```bash
pnpm develop
```

The Astro app runs at [http://localhost:4321/ds](http://localhost:4321/ds). `base` is `/ds` so the same build can be hosted on the chapter site later. `pnpm develop` builds the token theme first.

## Demos

| Demo                             | Route                                                         |
| -------------------------------- | ------------------------------------------------------------- |
| Docs catalog index               | [`/ds`](http://localhost:4321/ds)                             |
| Docs catalog index, English      | [`/ds/en`](http://localhost:4321/ds/en)                       |
| Home demo                        | [`/ds/home`](http://localhost:4321/ds/home)                   |
| Home demo, English               | [`/ds/home/en`](http://localhost:4321/ds/home/en)             |
| Newsletter web preview           | [`/ds/newsletter`](http://localhost:4321/ds/newsletter)       |
| Newsletter web preview, English  | [`/ds/newsletter/en`](http://localhost:4321/ds/newsletter/en) |
| Contact page demo                | [`/ds/contact`](http://localhost:4321/ds/contact)             |
| Contact page demo, English       | [`/ds/contact/en`](http://localhost:4321/ds/contact/en)       |
| Certification quiz demo          | [`/ds/quiz`](http://localhost:4321/ds/quiz)                   |
| Certification quiz demo, English | [`/ds/quiz/en`](http://localhost:4321/ds/quiz/en)             |
| LinkedIn post gallery            | [`/ds/linkedin`](http://localhost:4321/ds/linkedin)           |
| LinkedIn post gallery, English   | [`/ds/linkedin/en`](http://localhost:4321/ds/linkedin/en)     |
| PDF sample document              | [`/ds/pdf`](http://localhost:4321/ds/pdf)                     |
| PDF sample document, English     | [`/ds/pdf/en`](http://localhost:4321/ds/pdf/en)               |

Spanish is the default fixture. Storybook shows the same pages as `pages/DocsCatalogIndex`, `pages/HomeDemo`, `pages/NewsletterWebPreview`, `pages/ContactPageDemo`, `pages/CertificationQuizDemo`, `pages/LinkedInPostGallery`, and `pages/PdfSampleDocument`.

## Test

```bash
pnpm test
```

The suite is a seed check: `@isc2-chapter-spain/ui` resolves in the workspace. There are no component tests yet.

## How we test

`.github/workflows/pr-gate.yml` runs on pull requests and on pushes to `main`. The jobs are `lint`, `test`, `security`, `tokens`, `storybook`, `a11y`, `integration`, `email`, `linkedin`, `pdf`, `exports`, `release`, and (on `main` only) `publish`. `test` is the unit job. `storybook` runs the static build. `a11y` runs axe-core through Vitest. `integration` runs page composition checks through Vitest. `email` lints newsletter HTML fixtures and does not send mail. `linkedin` lints LinkedIn post fixtures and does not call LinkedIn APIs. `pdf` lints print-CSS HTML fixtures, writes a sample artifact, and does not call a print vendor. `exports` builds the token theme and checks the `@isc2-chapter-spain/ui` public exports map. `release` checks SemVer `0.y.z` preprod versioning, the changelog, publishability (`publishConfig` to GitHub Packages), and writes a dry-run tag plan — it does not publish and it does not force-push `main`. `publish` runs only after every gate job is green on a push to `main`; it creates `ui-vX.Y.Z`, a GitHub Release, and `pnpm publish` when that tag is new.

| Job           | Local command                   | Fails when                                                                                                                                                                         |
| ------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lint`        | `pnpm lint`                     | Biome reports a warning or an error                                                                                                                                                |
| `test`        | `pnpm test`                     | A unit test fails                                                                                                                                                                  |
| `security`    | `pnpm audit --audit-level high` | A high or critical advisory is present                                                                                                                                             |
| `tokens`      | `pnpm tokens:check`             | The token tree, an alias, or the theme emit fails, or the broken-alias fixture is accepted                                                                                         |
| `storybook`   | `pnpm storybook:build`          | The static Storybook build fails                                                                                                                                                   |
| `a11y`        | `pnpm test:a11y`                | axe-core reports a violation                                                                                                                                                       |
| `integration` | `pnpm test:integration`         | A page composition lacks one main                                                                                                                                                  |
| `email`       | `pnpm email:check`              | A fixture is unbalanced, uses web-only CSS, leaves the subset, or a `broken-` fixture is accepted                                                                                  |
| `linkedin`    | `pnpm linkedin:check`           | A fixture lacks the post shell, carries OAuth or API markers, or a `broken-` fixture is accepted                                                                                   |
| `pdf`         | `pnpm pdf:check`                | A fixture lacks the document shell or `@media print`, carries a print vendor marker, a `broken-` fixture is accepted, or the sample artifact is missing                            |
| `exports`     | `pnpm exports:check`            | The public exports map drifts, a listed entry file is missing, or an undocumented / primitive-token path is exported                                                               |
| `release`     | `pnpm release:check`            | The ui version is not `0.y.z`, maturity is not `preprod`, the package is not publishable, the changelog drifts from exports or carries secrets, or the dry-run artifact is missing |
| `publish`     | (main only)                     | A gate job failed; otherwise skips when `ui-vX.Y.Z` already exists, or fails when tag/release/publish to GitHub Packages fails                                                     |

The shared axe helper lives in `tests/a11y` and is not part of `pnpm test`. An atom adds `*.a11y.test.tsx` beside the component. That file runs in the `a11y` job only. Render the markup with `renderToStaticMarkup`, then pass the HTML to `expectNoA11yViolations` from `tests/a11y/axe.ts`.

```tsx
import { renderToStaticMarkup } from "react-dom/server";
import { expectNoA11yViolations } from "./axe";

await expectNoA11yViolations(
  renderToStaticMarkup(<button type="button">Save</button>),
);
```

Page rules stay off because a fragment is not a document: `region`, `landmark-one-main`, and `page-has-heading-one`. `color-contrast` stays off because jsdom does not compute the token colors. An empty button fails `button-name`. A button labeled Save passes.

The page composition helper lives in `tests/integration` and is not part of `pnpm test` or `pnpm test:a11y`. A page under `/ds` adds `*.integration.test.tsx` beside the page in `apps/docs/src` or `packages/ui/src`, or a file in `tests/integration`. That file runs in the `integration` job only. Render the page with `renderToStaticMarkup`, then pass the HTML to `expectPageComposition` from `tests/integration/page.ts`.

```tsx
import { renderToStaticMarkup } from "react-dom/server";
import { expectPageComposition } from "./page";

expectPageComposition(
  renderToStaticMarkup(
    <div>
      <main id="content" />
    </div>,
  ),
);
```

A catalog page has one `main`. A page with no main, or with two, fails the check.

`pnpm email:check` is the local email gate. It reads every HTML file in `emails/fixtures` and does not send mail. A file must be a balanced presentation table, with no `script`, no `form`, no `smtp:` marker, no `box-shadow`, no `var(`, and no `calc(`. Hex colors and `font-family` values must match `emails/subset.json`. `emails/fixtures/valid-newsletter.html` must pass. A file named `broken-*` must be rejected. `emails/fixtures/broken-unclosed-table.html` is rejected for an unclosed table. Biome ignores `emails/fixtures/broken-*.html`, so that fixture does not fail `lint`. Later email tasks add fixtures in the same folder. The subset map is covered by `tests/email-tokens.test.ts` in the unit job.

```bash
pnpm email:check
```

`pnpm linkedin:check` is the local LinkedIn gate. It confirms the `organisms/LinkedInPostSingleImage` Storybook story, then reads every HTML file in `linkedin/fixtures`. It does not call LinkedIn APIs and it has no OAuth credentials. A valid fixture must expose `data-slot="linked-in-post-shell"` and must not contain OAuth, LinkedIn API hosts, access tokens, client secrets, or bearer tokens. `linkedin/fixtures/valid-post.html`, `linkedin/fixtures/valid-single-image.html`, and `linkedin/fixtures/valid-carousel-slide.html` must pass. A file named `broken-*` must be rejected. `linkedin/fixtures/broken-missing-shell.html` is rejected for a missing shell slot. Biome ignores `linkedin/fixtures/broken-*.html`, so that fixture does not fail `lint`. Later LinkedIn tasks add fixtures in the same folder.

```bash
pnpm linkedin:check
```

`pnpm pdf:check` is the local PDF gate. It confirms the `organisms/PdfCover` Storybook story, then reads every HTML file in `pdf/fixtures`. It does not call a print vendor and it has no print-shop credentials. A valid fixture must expose `data-slot="pdf-document-shell"` and `@media print`, and must not contain DocRaptor, PrintNode, Prince API hosts, or print API key markers. `pdf/fixtures/valid-document.html`, `pdf/fixtures/valid-cover.html`, and `pdf/fixtures/valid-content-section.html` must pass. A file named `broken-*` must be rejected. `pdf/fixtures/broken-missing-shell.html` is rejected for a missing shell slot. On success the checker writes `pdf/out/sample-document.html`, and the `pdf` job asserts that file. Biome ignores `pdf/fixtures/broken-*.html`, so that fixture does not fail `lint`. Later PDF tasks add fixtures in the same folder. The PDF engine is print-CSS (browser print to PDF), as decided in [#99](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/99); binary PDF rendering and react-pdf are out of scope.

```bash
pnpm pdf:check
```

`pnpm exports:check` is the local public-exports gate. It builds `packages/ui/dist/tokens.theme.css`, then reads `packages/ui/package.json`. The only public entrypoints are `.` (`src/index.ts`), `./styles.css` (`src/styles/globals.css`), and `./theme.css` (`dist/tokens.theme.css`). Primitive token JSON under `tokens/` is not a public export. An unexpected export key, a missing target file, or a `files` allowlist that omits `src` or `dist` fails the check. `tests/exports.test.ts` covers the same contract in the unit job.

```bash
pnpm exports:check
```

`pnpm release:check` is the local SemVer preprod merge gate. It reads `packages/ui/package.json` and `CHANGELOG.md`. The ui package must be SemVer `0.y.z` with `release_maturity: preprod`, must not be `"private": true`, and must set `publishConfig.registry` to `https://npm.pkg.github.com`. The changelog must document that version and the public export keys (`.`, `./styles.css`, `./theme.css`) and must not contain registry tokens or other secrets. On success the checker writes `release/out/dry-run.json` with the planned package tag and git tag (`publish: false`). It does not create tags, does not publish, and does not force-push `main`. Real publish on `main` uses Actions auth (`NODE_AUTH_TOKEN` repository secret when set, otherwise `github.token` with `packages: write`) — never commit those. `1.y.z` production requires an explicit promotion outside this gate. `tests/release.test.ts` covers the same contract in the unit job. The `release` job asserts the dry-run artifact. Source of truth for the publish workflow: this README Versioning section and [docs/adr/0001-release-publish-on-main.md](docs/adr/0001-release-publish-on-main.md).

```bash
pnpm release:check
```

`pnpm format` writes Biome fixes. Formatting is part of `pnpm lint`, so an unformatted file fails the gate.

Moderate advisories do not fail `security`. The recurring dependency scan is separate and is described in Daily scan.

This private repository cannot enable GitHub rulesets on the current plan, so the checks are reported on the pull request and are not a platform-enforced required status. Treat a red gate as a failed review.
`tests/composition.test.ts` guards the tier direction inside `pnpm test`. It parses every component source under `packages/ui/src/components` and fails twice: when a component imports from its own tier or a higher tier (`particles < atoms < molecules < organisms < templates < pages`), and when a component outside the `atoms` and `particles` tiers renders a raw `<button>`, `<a>`, `<img>` or `<input>`. The exception table lives in that test next to the rules it relaxes, keyed by file path and either the raw element or the same-tier import specifier, with a one-line reason that names the ADR or the documented layout decision. A stale entry also fails, so a change that removes the deviation removes its exception too. Add an exception only after the ADR or the README paragraph that records the decision, and never loosen the rule itself. Install, test and deploy steps do not change.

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

Storybook runs at [http://localhost:6006](http://localhost:6006) and loads stories from `packages/ui/src`. `pnpm storybook` builds the token CSS first. The Accessibility addon panel (`@storybook/addon-a11y`) shows axe-core violations, passes, and incomplete results for each story while you review in the browser — the Vitest `a11y` CI job remains the merge gate.

The toolbar carries a Theme switch (`@storybook/addon-themes`) with `light` and `dark`. It toggles the `.dark` class the generated theme already emits, on the preview document root, and it defaults to `light`; the choice lives in Storybook globals, so a URL such as `iframe.html?globals=theme:dark` reproduces it and a reload keeps it. Dark is scaffolding for now: `packages/ui/dist/tokens.theme.css` declares an empty `.dark` block because dark semantic aliases are deferred to post-0.1 ([#95](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/95)), so selecting dark adds the class and changes no color.

### Manager chrome

The manager chrome — sidebar, toolbar, panels, and the Docs pages — carries a Storybook theme built in `.storybook/theme.ts` from the same light values the preview uses: primary `#3f8e44`, background, muted, border, foreground, and the `Open Sans` stack. It is a mapped approximation, not the tokens themselves: the manager runs outside the preview iframe and cannot read `tokens.theme.css`, so each value is copied and `tests/storybook-manager-theme.test.ts` fails when it drifts from the generated theme. The preview stays the source of truth — a story renders the real CSS variables.

Two token decisions move the chrome later: the primary green is provisional while [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94) stays open, so a primary change has to be mirrored in `.storybook/theme.ts`; and the manager base stays `light` because dark semantic aliases are deferred to post-0.1 ([#95](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/95)), so there are no dark surfaces to read yet.

### Docs-only pages

`docs/**/*.mdx` is a second stories glob: a page titled by its `<Meta title="Documentation/…">` block shows up in the sidebar next to component stories without being attached to one, which is how guides like the brand audit or the consumer install can be read in the catalog. The convention is one source of truth per guide — the canonical `docs/<name>.md` stays what reviewers read in a diff, and `docs/<name>.mdx` is the catalog view that mirrors it. Storybook compiles only MDX, so a `.md` guide that should be readable in the catalog needs that view; `../docs/**/*.mdx` is the only glob for docs-only pages, so a guide never grows a second home. `docs/storybook-pages.mdx` is both the first page and the how-to, `docs/brand-audit.mdx` is the in-catalog view of the brand audit, `docs/consumer-guide.mdx` is the in-catalog view of the consumer install guide, and `tests/storybook-docs-mdx.test.ts` fails when the glob, a page, or this note drifts. A page that mirrors a canonical guide carries a guard test of its own: `tests/storybook-brand-audit-page.test.ts` fails when a section or a sourced hex value of `docs/brand-audit.md` is missing from its page, and `tests/storybook-consumer-guide-page.test.ts` does the same for `docs/consumer.md`, plus the copy-safe fences and the `${NODE_AUTH_TOKEN}` placeholder the install section depends on. `docs/introduction.mdx` is the entry point for first-time visitors — what the package is, the two surfaces (Storybook and `/ds`), how to open each, and where to read next — derived from this README rather than owning a third copy of the commands: `tests/storybook-introduction-page.test.ts` fails when a command or route it quotes stops existing here. `docs/tokens-overview.mdx` explains the token pipeline once — where `tokens/` is generated from, the three layers the stylesheet emits (`:root`, the shadcn names, `@theme inline`), the semantic roles and their utilities, and the dark-theme decision (deferred to post-0.1 under #95) and the open primary-green caveat (recorded under #94) — derived from this README and the committed `tokens/` tree rather than owning a copy of the token table: `tests/storybook-tokens-page.test.ts` fails when a `pnpm tokens:*` command, a custom property, a hex, or a contrast ratio on that page stops matching what ships. `docs/email-tokens.mdx` covers the one surface the web theme does not reach — the inline email subset in `emails/subset.json`, its CSS literals, the three constructs the validator refuses (`box-shadow`, `var(`, `calc(`), and how the map relates to `tokens/` — derived from this README and that file: `tests/storybook-email-tokens-page.test.ts` reproduces the subset table row for row and fails when a hex, a spacing step, a source token, a story reference, or a validator message on the page stops matching. `docs/package-exports.mdx` states the three-entrypoint rule — `.`, `./styles.css`, `./theme.css` — and the deep imports the map refuses, derived from `packages/ui/package.json` and `scripts/exports.mjs`: `tests/storybook-package-exports-page.test.ts` fails when an entrypoint, a target file, a forbidden key, a `files` entry, or the `sideEffects` claim on that page stops matching the manifest. `docs/versioning.mdx` states the `0.y.z` rule, points at `CHANGELOG.md` as the history, and spells out that the `pnpm release:check` dry run never publishes or tags: `tests/storybook-versioning-page.test.ts` fails when the version, the maturity, a quoted release number, a dry-run field, or a `pnpm` command on that page stops matching the manifest, the changelog, or `scripts/release.mjs`. `docs/non-goals.mdx` mirrors the Non-goals section as a scannable table plus the shipped `/ds` routes: `tests/storybook-non-goals-page.test.ts` derives every boundary from that section and fails when a token family, a palette name, a demo route, an issue number, or one of the three gate claims on the page stops matching it. `Documentation` reads in a deliberate order — Introduction, Consumer guide, Brand audit, Storybook pages — because `.storybook/preview.ts` sets `options.storySort`; a page the order does not list, like Tokens or Email tokens, follows the listed ones alphabetically, which is why both end the group.

### Controls

The Controls panel is for chapter volunteers and designers who explore components without editing TypeScript. Pick the input shape least likely to accept an invalid value (“ojo de buen cubero”):

| Kind of prop                                                                            | Control                                                                  |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Fixed option list, enum, or discrete token / spacing scale (e.g. `1\|2\|3\|4\|5\|6\|8`) | **select** — never a free number that allows mid-values like `7`         |
| True numeric range (e.g. `rows`)                                                        | **number** with `min` / `max` / `step` (range slider OK when continuous) |
| On / off                                                                                | **boolean**                                                              |
| Short free copy                                                                         | **text**                                                                 |
| URLs / paths                                                                            | **text** (avoid exotic control types)                                    |

Default **hide** from Controls (see `.storybook/preview.ts`): `className`, `asChild`, `ref`, event handlers (`on*`), `children` / ReactNode trees and other slot trees, and `dangerouslySetInnerHTML`. A story may re-enable a simple string label when that is the playground knob. Prefer a dedicated **Playground** (or args-driven Default) story when existing stories are render-only galleries. Arrays of items or options stay as fixtures; expose scalar knobs (labels, locale, enums) around them. Do not change public component APIs only to feed Controls.

Per-component `argTypes` and playgrounds: [#182](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/182)–[#241](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/241) (blocked on this conventions baseline). Excluded (no useful public props): `Status/Seed`, `Tokens/Extension`.

Stories today are `Status/Seed`, `Tokens/Extension`, `particles/Stack`, `particles/Spacer`, `particles/VisuallyHidden`, `particles/Skeleton`, `atoms/Button`, `atoms/EmailButton`, `atoms/Link`, `atoms/Badge`, `atoms/Separator`, `atoms/Input`, `atoms/Label`, `atoms/Image`, `atoms/Card`, `atoms/DropdownMenu`, `atoms/NavigationMenu`, `atoms/RadioGroup`, `atoms/Sheet`, `atoms/Tabs`, `atoms/Textarea`, `atoms/Select`, `atoms/Checkbox`, `atoms/CertificationIcon`, `atoms/CartIcon`, `atoms/TrashIcon`, `molecules/ButtonGroup`, `molecules/CheckboxField`, `molecules/ContentCard`, `molecules/EmailNewsList`, `molecules/EmailPostCard`, `molecules/EmailShareRow`, `molecules/EventCard`, `molecules/EventCategoryTabs`, `molecules/InputField`, `molecules/InsightCard`, `molecules/NavDropdown`, `molecules/PromoBar`, `molecules/QuizStep`, `molecules/RadioField`, `molecules/SearchGuidance`, `molecules/SearchField`, `molecules/SelectField`, `molecules/SiteHeaderIconSubmenu`, `molecules/SiteHeaderImageCta`, `molecules/SiteHeaderMenuInfo`, `molecules/SiteHeaderTextSubmenu`, `molecules/SiteSearchForm`, `molecules/TextareaField`, `organisms/EmailBrandedFooter`, `organisms/EmailBrandedHeader`, `organisms/LinkedInPostCarouselSlide`, `organisms/LinkedInPostSingleImage`, `organisms/PdfContentSection`, `organisms/PdfCover`, `organisms/SiteHeader`, `organisms/SiteHeaderMenu`, `organisms/SiteHeaderMiniCart`, `organisms/SiteHeaderUtilityBar`, `organisms/SiteSearch`, `organisms/SiteFooter`, `organisms/EventsSection`, `organisms/HeroBanner`, `organisms/HomeBanner`, `organisms/MissionSection`, `organisms/InsightsSection`, and `organisms/ContactForm`, and `organisms/CertificationInterestQuiz`, and `templates/MarketingPageShell`, and `templates/DocsCatalogShell`, and `templates/EmailNewsletterShell`, and `pages/HomeDemo`, and `pages/DocsCatalogIndex`, and `pages/NewsletterWebPreview`, and `pages/ContactPageDemo`, and `pages/CertificationQuizDemo`, and `pages/LinkedInPostGallery`, and `pages/PdfSampleDocument`. The pull request gate runs the static build:

```bash
pnpm storybook:build
```

## Versioning

`@isc2-chapter-spain/ui` uses SemVer `0.y.z` while `release_maturity` is `preprod` (see `packages/ui/package.json`). Breaking changes may land in minor bumps under `0.y.z`. Do not publish `1.y.z` without an explicit promotion decision. The living history of the shipped public surface is [CHANGELOG.md](CHANGELOG.md).

**How a release happens (source of truth for #265):**

1. On the releasing PR, bump `packages/ui/package.json` `version` and add an adequate `## [x.y.z]` section to `CHANGELOG.md` (notable Added/Changed/Fixed/Breaking as applicable; public export keys when the map changes; no secrets). `pnpm release:check` must pass before merge.
2. After merge to `main`, when every PR-gate job is green, the `publish` job runs. If `ui-vX.Y.Z` is new, it builds the token theme, publishes to GitHub Packages (`https://npm.pkg.github.com`), pushes tag `ui-vX.Y.Z`, and creates a GitHub Release whose notes are that changelog section. If the tag already exists, publish is skipped (no no-op republish).
3. Auth: optional repository secret `NODE_AUTH_TOKEN` (PAT with `write:packages`); otherwise the job uses `github.token` with `packages: write`. Never commit tokens. Forks never publish.

Registry decision: **GitHub Packages**, not public npmjs.org, for this private org package ([ADR 0001](docs/adr/0001-release-publish-on-main.md)). Run `pnpm release:check` locally for the dry-run plan (`release/out/dry-run.json`, `publish: false`).

## Package

`@isc2-chapter-spain/ui` is a workspace package (`packages/ui`) at `0.1.0` (`release_maturity: preprod`) published to GitHub Packages with restricted access. Consumers import only the public map: `@isc2-chapter-spain/ui` for components and types, `@isc2-chapter-spain/ui/styles.css` for the Tailwind entry, and `@isc2-chapter-spain/ui/theme.css` for the generated token theme. Do not deep-import `src/components` or `tokens/primitive`. The public entry exports `packageName`, the Button, EmailButton, Link, Badge, Separator, Input, Label, Image, Card, and CertificationIcon atoms, `DropdownMenu` with its caret trigger, items, labels, separators, and submenus, `NavigationMenu` with its list, triggers, links, and panel, `RadioGroup` with its items, `Sheet` with its panel, title, and close control, `Tabs` with its list, triggers, and panels, `Textarea` for a multiline value, `Select` with its trigger, value, and options, `Checkbox` for a boolean value, `CertificationIcon` for the white generic certification frame with a one-pixel black border, an inner-face shadow, a base shadow and one fragment color per certification, `CartIcon` for the cart glyph, `TrashIcon` for the delete glyph, `ButtonGroup` for related actions, `CheckboxField` for a consent choice, `ContentCard` for an insight or event, `EmailNewsList` for a newsletter news list, `EmailPostCard` for a newsletter story card, `EmailShareRow` for a newsletter share row, `EventCard` for the events card with a badge and detail rows, `EventCategoryTabs` for the events category tab bar, `InputField` for a labeled form value, `NavDropdown` for a navigation item with a menu, `PromoBar` for a promotional card with an image, scrim and CTA pill, `QuizStep` for one quiz question, `RadioField` for a labeled choice, `SearchGuidance` for the guidance row of an opened search panel, `SearchField` for a chapter query, `SelectField` for one value from a list, `SiteHeaderIconSubmenu` for a grid of icon links in a header menu, `SiteHeaderImageCta` for the square background-image link block of a header menu, `SiteHeaderMenuInfo` for the title and description block of a header menu, `SiteHeaderTextSubmenu` for a titled vertical link list in a header menu, `SiteSearchForm` for the header search input and submit row, `TextareaField` for a multiline value, `SiteHeader` for the chapter header, `SiteHeaderMenu` for the header menu panel, `SiteHeaderMiniCart` for the cart trigger and slide-in panel, `SiteHeaderUtilityBar` for the dark utility tab above the navigation, `SiteFooter` for the chapter footer, `EventsSection` for the events category tabs over an event grid, `HeroBanner` for the general page masthead, `HomeBanner` for the homepage introduction, `MissionSection` for the mission and its objectives, and `InsightsSection` for a titled insight card grid, and `ContactForm` for the contact message, and `CertificationInterestQuiz` for a certification interest quiz, and `EmailBrandedHeader` for a newsletter masthead, and `EmailBrandedFooter` for a newsletter footer, and `LinkedInPostSingleImage` for a LinkedIn single-image post, and `LinkedInPostCarouselSlide` for one LinkedIn carousel slide, and `PdfContentSection` for a PDF interior page, and `PdfCover` for a PDF cover page, and `MarketingPageShell` for a marketing page frame, and `DocsCatalogShell` for the `/ds` catalog, and `EmailNewsletterShell` for a newsletter document, and `HomeDemo` for the chapter homepage, and `DocsCatalogIndex` for the catalog index, and `NewsletterWebPreview` for a newsletter read in the browser, and `ContactPageDemo` for the contact page, and `CertificationQuizDemo` for a sample certification quiz, and `LinkedInPostGallery` for LinkedIn post demos in `/ds`, and `PdfSampleDocument` for a PDF sample in `/ds`. Templates have no automated tests by design. `HomeDemo`, `DocsCatalogIndex`, `NewsletterWebPreview`, `ContactPageDemo`, `CertificationQuizDemo`, `LinkedInPostGallery`, and `PdfSampleDocument` each have an integration test and an accessibility test.

```ts
import {
  Badge,
  Button,
  EmailButton,
  EmailBrandedFooter,
  EmailBrandedHeader,
  LinkedInPostCarouselSlide,
  LinkedInPostSingleImage,
  PdfContentSection,
  PdfCover,
  ButtonGroup,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CheckboxField,
  ContentCard,
  EmailNewsList,
  EmailPostCard,
  EmailShareRow,
  EventCard,
  EventCategoryTabs,
  InputField,
  InsightCard,
  NavDropdown,
  PromoBar,
  QuizStep,
  RadioField,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  Link,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  RadioGroup,
  RadioGroupItem,
  SearchGuidance,
  SearchField,
  SiteSearchForm,
  SiteSearch,
  Select,
  SelectContent,
  SelectField,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
  CertificationInterestQuiz,
  ContactForm,
  EventsSection,
  HeroBanner,
  HomeBanner,
  InsightsSection,
  MissionSection,
  SiteFooter,
  SiteHeader,
  DocsCatalogShell,
  EmailNewsletterShell,
  MarketingPageShell,
  DocsCatalogIndex,
  HomeDemo,
  CertificationQuizDemo,
  ContactPageDemo,
  LinkedInPostGallery,
  NewsletterWebPreview,
  PdfSampleDocument,
  Skeleton,
  Spacer,
  Stack,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TextareaField,
  VisuallyHidden,
  badgeVariants,
  buttonGroupVariants,
  buttonVariants,
  cardContentVariants,
  cardDescriptionVariants,
  cardFooterVariants,
  cardHeaderVariants,
  cardTitleVariants,
  cardVariants,
  checkboxFieldVariants,
  checkboxVariants,
  contentCardVariants,
  dropdownMenuContentVariants,
  dropdownMenuItemVariants,
  dropdownMenuTriggerVariants,
  inputVariants,
  inputFieldVariants,
  labelVariants,
  linkVariants,
  navDropdownVariants,
  navigationMenuTriggerStyle,
  packageName,
  promoBarCtaVariants,
  promoBarVariants,
  quizStepVariants,
  radioGroupItemVariants,
  radioGroupVariants,
  radioFieldVariants,
  searchFieldVariants,
  selectContentVariants,
  selectFieldVariants,
  selectItemVariants,
  selectTriggerVariants,
  separatorVariants,
  sheetContentVariants,
  certificationInterestQuizVariants,
  contactFormVariants,
  homeBannerVariants,
  insightsSectionVariants,
  docsCatalogShellVariants,
  emailNewsletterShellVariants,
  marketingPageShellVariants,
  missionSectionVariants,
  siteFooterVariants,
  siteHeaderVariants,
  tabsListVariants,
  tabsTriggerVariants,
  textareaVariants,
  textareaFieldVariants,
} from "@isc2-chapter-spain/ui";
```

Tailwind is shadcn-ready: `packages/ui/components.json` sets `tailwind.cssVariables` to `true`, style `base-nova`, and base color `neutral`. Those are CLI defaults, not brand decisions. `packages/ui/src/styles/globals.css` imports Tailwind and does not define color values.

## Brand

The audit is [docs/brand-audit.md](docs/brand-audit.md). It is not a sign-off. [#93](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/93) is still open.

ISC2 permits the chapter to use its brand in this design system for chapter matters, and no wider. [ADR 0004](docs/adr/0004-isc2-brand-use-permission.md) records that permission as the written OK for [#93](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/93). It is not the token sign-off: the audit review and the contested green ([#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94)) are still open.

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

Components, apps, and stories use the public contract below. Do not use `primitive.*` from those places.

`:root` has one custom property per token, plus the shadcn and extension names. `@theme inline` maps each public name to a Tailwind utility: `--color-primary: var(--primary)` is `bg-primary` and `text-primary`. `.dark` is emitted and sets nothing, so dark mode shows the light values; dark theme is deferred to post-0.1 ([#95](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/95)).

`bg-primary` aliases `primitive.color.brand.500` (`#3f8e44`). `text-primary-foreground` is black. White on that green is 4.07:1, large text only. Black on it is 5.16:1. `bg-destructive` aliases `primitive.color.red.600` (`#dc2626`). The current shadcn destructive button uses `text-white` on that fill, at 4.83:1. There is no `destructive-foreground` token. `text-link` aliases `primitive.color.brand.600` (`#2f7434`): 5.72:1 on `background` and 5.25:1 on `muted`, so the `link` button and link text clear AA at 14px where `primary` is 4.07:1 on white and 3.73:1 on `muted` ([ADR 0012](docs/adr/0012-button-link-contrast-token.md)). `text-link-blue` aliases `primitive.color.link-blue` (`#227cb4`), the legacy chapter link hover blue: 4.56:1 on `background` clears AA for normal text, but 4.18:1 on `muted` does not, so hover it on a white surface. `text-foreground` uses `--color-foreground`. `bg-dark-blue` aliases `primitive.color.dark-blue` (`#0b2d5b`), the SiteHeaderImageCta fill; `text-white-00` aliases `primitive.color.white` (`#ffffff`), and `from-black-100` reads `--color-black-100` (`#000000`) so the card's gradient starts opaque black at 0% with Tailwind's default 0% and 100% stops (issue #479).

`bg-success` aliases `primitive.color.green.800` (`#166534`) with white text at 7.13:1. `bg-warning` aliases `primitive.color.amber.600` (`#d97706`) with black text at 6.59:1. `bg-info` aliases `primitive.color.blue.700` (`#1d4ed8`) with white text at 6.70:1. Those fills are not PDF Lime `#9AC23C`, Marigold `#ECC623`, or Cornflower `#5466AE`. `Tokens/Extension` paints the three fills.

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
| `semantic.color.link`                       | `--link`                       | `text-link`                       |
| `semantic.color.link-blue`                  | `--link-blue`                  | `text-link-blue`                  |
| `semantic.color.dark-blue`                  | `--dark-blue`                  | `bg-dark-blue`                    |
| `semantic.color.white-00`                   | `--white-00`                   | `text-white-00`                   |
| `semantic.color.black-100`                  | `--black-100`                  | `from-black-100`                  |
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
| `extension.color.success`                   | `--success`                    | `bg-success`                      |
| `extension.color.success-foreground`        | `--success-foreground`         | `text-success-foreground`         |
| `extension.color.warning`                   | `--warning`                    | `bg-warning`                      |
| `extension.color.warning-foreground`        | `--warning-foreground`         | `text-warning-foreground`         |
| `extension.color.info`                      | `--info`                       | `bg-info`                         |
| `extension.color.info-foreground`           | `--info-foreground`            | `text-info-foreground`            |
| `extension.color.brand-on-dark`             | `--brand-on-dark`              | `text-brand-on-dark`              |

`brand-on-dark` is alias of `primitive.color.lime.500`, the PDF secondary accent Lime `#9AC23C`: 9.57:1 on `neutral.950` where the previous `brand.550` `#008c6e` measured 4.69:1, so it is not the primary green `#3f8e44` ([ADR 0007](docs/adr/0007-secondary-lime-for-footer-headings.md)). It is not overridden by `.dark`; dark theme is deferred to post-0.1 ([#95](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/95)).

`muted-foreground` is `primitive.color.neutral.500`. On white that is 4.74:1. On `muted` (`neutral.100`) it is 4.35:1, so it is not a body-text pair. Focus styling uses `ring` only. `rounded-sm`, `rounded-md`, and `rounded-xl` are `calc()` from `--radius`. They are not source tokens.

## Email tokens

`emails/subset.json` is the inline email subset. Fixtures and later email blocks use CSS literals from that file. They do not import the web theme or custom properties. The map is a subset of the semantic colors and spacing, not a second token tree.

| Name                 | CSS property       | Value               | Source                              |
| -------------------- | ------------------ | ------------------- | ----------------------------------- |
| `background`         | `background-color` | `#ffffff`           | `semantic.color.background`         |
| `foreground`         | `color`            | `#0a0a0a`           | `semantic.color.foreground`         |
| `primary`            | `background-color` | `#3f8e44`           | `semantic.color.primary`            |
| `primary-foreground` | `color`            | `#000000`           | `semantic.color.primary-foreground` |
| `link`               | `color`            | `#2f7434`           | `semantic.color.link`               |
| `border`             | `border-color`     | `#e5e5e5`           | `semantic.color.border`             |
| `muted`              | `background-color` | `#f5f5f5`           | `semantic.color.muted`              |
| `font.family`        | `font-family`      | `Arial, sans-serif` | `primitive.font.family.sans`        |
| `spacing.1`          | padding / margin   | `4px`               | `primitive.space.1`                 |
| `spacing.2`          | padding / margin   | `8px`               | `primitive.space.2`                 |
| `spacing.4`          | padding / margin   | `16px`              | `primitive.space.4`                 |
| `spacing.6`          | padding / margin   | `24px`              | `primitive.space.6`                 |
| `radius.base`        | `border-radius`    | `0`                 | email clients; web radius stays     |

Primary follows PDF ISC2 Green `#3f8e44` while [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94) is open. The chapter site green `#006852` is recorded under `unresolved.primary.alternate` and is not a mapped color. Black on `#3f8e44` is 5.16:1. Foreground on background and foreground on muted clear AA for normal text.

The email family is `Arial, sans-serif`. Open Sans stays on the web stack. Mail clients that lack Open Sans already fall back to Arial; the subset uses that fallback as the only face.

Unsupported in email fixtures: `box-shadow`, `var(`, and `calc(`. The web theme keeps shadows and custom properties. Email fixtures do not.

### Email components

| Component            | Level    | Path                                                        |
| -------------------- | -------- | ----------------------------------------------------------- |
| `EmailButton`        | atom     | `packages/ui/src/components/atoms/email-button`             |
| `EmailNewsList`      | molecule | `packages/ui/src/components/molecules/email-news-list`      |
| `EmailPostCard`      | molecule | `packages/ui/src/components/molecules/email-post-card`      |
| `EmailShareRow`      | molecule | `packages/ui/src/components/molecules/email-share-row`      |
| `EmailBrandedHeader` | organism | `packages/ui/src/components/organisms/email-branded-header` |
| `EmailBrandedFooter` | organism | `packages/ui/src/components/organisms/email-branded-footer` |

The whole email family is an explicit exception to atom composition: it keeps tables, inline styles and raw `<img>` elements because the target mail clients do not support the web atoms, and only `EmailButton` is composed. [ADR 0010](docs/adr/0010-email-components-keep-tables-inline-styles-and-raw-images.md) states the exception, lists the allowed raw elements per file and records why the `EmailNewsList` anchor stays raw. The email components are email-only: they never replace the web components.

`emails/fixtures/valid-email-button.html`, `emails/fixtures/valid-email-branded-header.html`, `emails/fixtures/valid-email-branded-footer.html`, `emails/fixtures/valid-email-post-card.html`, `emails/fixtures/valid-email-news-list.html`, and `emails/fixtures/valid-email-share-row.html` are the static demos. Storybook shows `atoms/EmailButton`, `molecules/EmailNewsList`, `molecules/EmailPostCard`, `molecules/EmailShareRow`, `organisms/EmailBrandedHeader`, and `organisms/EmailBrandedFooter`.

## Non-goals

- No component, app, or story reads `primitive.*`. Primitives stay the source tree.
- No `color.text.*`, `color.action.*`, `color.surface.*`, `color.focus`, or `component.*` tokens.
- No general certification palette. The nine live isc2.org certification colors ship only for `CertificationHeader` ([#96](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/96), [ADR 0005](docs/adr/0005-certification-color-set-and-foreground-pairing.md)) and are never aliased from `semantic.*` or `extension.*`. PDF Lime, Marigold, and Cornflower are still not general UI colors.
- No certification marks. The package ships no certification logo, badge or traced certification mark ([#371](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/371), [ADR 0006](docs/adr/0006-certification-marks-not-bundled.md)). `CertificationIcon` traces the generic rounded-square frame with a colored bottom-right fragment and no acronym ([ADR 0015](docs/adr/0015-certification-icon-atom.md)); the certification header still names the certification in text.
- No dark values. Dark theme is deferred to post-0.1; `.dark` stays empty ([#95](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/95)).
- No full web token dump into email. The email map is the subset in `emails/subset.json`.
- The only shipped pages are `HomeDemo`, at `/ds/home`, `DocsCatalogIndex`, at `/ds`, `NewsletterWebPreview`, at `/ds/newsletter`, `ContactPageDemo`, at `/ds/contact`, `CertificationQuizDemo`, at `/ds/quiz`, `LinkedInPostGallery`, at `/ds/linkedin`, and `PdfSampleDocument`, at `/ds/pdf`. The only shipped templates are `DocsCatalogShell`, `EmailNewsletterShell`, and `MarketingPageShell`, and templates have no automated tests by design. The only shipped organisms are `SiteHeader`, `SiteHeaderMenu`, `SiteHeaderMiniCart`, `SiteHeaderUtilityBar`, `SiteSearch`, `SiteFooter`, `EventsSection`, `HeroBanner`, `HomeBanner`, `MissionSection`, `InsightsSection`, `ContactForm`, `CertificationHeader`, `CertificationInterestQuiz`, `EmailBrandedHeader`, `EmailBrandedFooter`, `LinkedInPostSingleImage`, `LinkedInPostCarouselSlide`, `PdfContentSection`, and `PdfCover`. The only shipped molecules are `ButtonGroup`, `CheckboxField`, `ContentCard`, `EmailNewsList`, `EmailPostCard`, `EmailShareRow`, `EventCard`, `EventCategoryTabs`, `InputField`, `InsightCard`, `NavDropdown`, `PromoBar`, `Prose`, `QuizStep`, `RadioField`, `SearchGuidance`, `SearchField`, `SelectField`, `SiteHeaderIconSubmenu`, `SiteHeaderImageCta`, `SiteHeaderMenuInfo`, `SiteHeaderTextSubmenu`, `SiteSearchForm`, and `TextareaField`. The only shipped atoms are `Button`, `EmailButton`, `Link`, `Badge`, `Separator`, `Input`, `Label`, `Image`, `Card`, `DropdownMenu`, `NavigationMenu`, `RadioGroup`, `Sheet`, `Tabs`, `Textarea`, `Select`, `Checkbox`, `CertificationIcon`, `CartIcon`, and `TrashIcon`. The only shipped particles are `Stack`, `Spacer`, `VisuallyHidden`, and `Skeleton`.

## Source scales

Not the public contract.

| Path                                                   | What it is                                                                                                                                                                                                        |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `primitive.color.brand.50` … `950`                     | Step `500` is PDF ISC2 Green `#3f8e44`, provisional ([#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94)). Other steps are OKLCH derivations of that hex. Chapter `#006852` is not a step. |
| `primitive.color.neutral.50` … `950`                   | Tailwind CSS v3.4.17 `neutral`, the shadcn `baseColor`. PDF ISC2 Gray `#EBEBEB` is not a step.                                                                                                                    |
| `primitive.color.green`, `amber`, `red`, `blue`        | The same Tailwind scales. Success, warning, and info alias green, amber, and blue. Destructive aliases red. They are not PDF Lime, Marigold, Cornflower, or Cobalt.                                               |
| `primitive.color.white`, `primitive.color.black`       | `#ffffff` and PDF Rich Black `#000000`.                                                                                                                                                                           |
| `primitive.space.1` … `24`                             | Integer keys from the Tailwind spacing scale. The guidelines print no spacing scale.                                                                                                                              |
| `primitive.font.family.sans`                           | Chosen stack: Open Sans with Arial fallback ([#103](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/103)). Chapter-site Lato and Roboto are not adopted.                                         |
| `primitive.font.family.mono`                           | Tailwind's default monospace stack. The guidelines name no monospace face.                                                                                                                                        |
| `primitive.font.size.xs` … `4xl`                       | Tailwind text sizes. The guidelines print no type scale.                                                                                                                                                          |
| `primitive.font.weight.regular`, `bold`                | PDF Regular `400` and Bold `700`.                                                                                                                                                                                 |
| `primitive.font.lineHeight.tight`, `normal`, `relaxed` | Unitless defaults. The guidelines print no line-height.                                                                                                                                                           |
| `primitive.radius.base`                                | `0.5rem`. One base. The guidelines print no radius.                                                                                                                                                               |
| `primitive.duration.fast`, `base`, `slow`              | `150ms`, `300ms`, `500ms`. The guidelines print no motion.                                                                                                                                                        |
| `primitive.easing.linear`, `in`, `out`, `in-out`       | Tailwind's default easings.                                                                                                                                                                                       |

## Components

Atoms:

- `Button` in `packages/ui/src/components/atoms/button`. It triggers an action. `variant` is `default` (primary), `destructive`, `outline`, `secondary`, `ghost`, `link`, or `siteHeaderMenuTrigger`. `size` is `default`, `sm`, `lg`, or `icon`. `asChild` renders the child element instead of a button, and the child keeps its role. The focus ring uses the `ring` token. On hover a button keeps its colour and changes shape: the base carries `hover:rounded-full`, so the corners become a pill for every variant and size, and the transition list includes `border-radius` with `motion-reduce:transition-none`, so the radius snaps when reduced motion is requested. The focus state never adopts the hover radius, and `link` keeps `hover:underline` instead of a shape change. Except for `siteHeaderMenuTrigger`, no variant changes colour on hover; every other variant keeps its resting pair. `siteHeaderMenuTrigger` is the main navigation trigger of the rebuilt header: a full-width square row with `justify-between` and no hover radius, resting on `foreground` text, painting the `accent` fill on hover and active with `foreground` text (`hover:text-black-100` and `bg-gray-30` in the legacy reference map to `foreground` and `accent`), and overriding the focus ring colour to the `primary` green (`focus:ring-isc2-green` in the reference) while `focus-visible:outline-none` stays. Its content is the caller's label plus an inline chevron SVG marked `aria-hidden` with `data-slot="button-chevron"`; the chevron is hidden (`opacity-0`) at rest, shows on hover (`group-hover:opacity-100`) and when the button carries `aria-expanded="true"` (`group-aria-expanded:opacity-100`), and turns 180 degrees in that expanded state (`group-aria-expanded:rotate-180`) with `motion-reduce:transition-none`. The variant defaults `type` to `button`, and `aria-expanded`, `aria-controls`, and `onClick` are passed through by the owner; `asChild` keeps a single child without the chevron. The variant renders nothing else: no menu content and no panel. The `link` variant paints `text-link`, a darker green than `primary` so 14px link text clears AA on light surfaces. Destructive text is white, because there is no `destructive-foreground` token and white on the destructive fill clears 4.5:1. A caller-supplied `data-slot` replaces the atom's own `data-slot="button"`, the same way `Link` and `Image` let the caller name the element; without one the element carries `data-slot="button"`. The component does not accept `style`.

```tsx
import { Button } from "@isc2-chapter-spain/ui";

<Button type="button">Save</Button>;
```

- `EmailButton` in `packages/ui/src/components/atoms/email-button`. It is a table-safe newsletter call to action. The root is a presentation table with one cell. The cell fill is the email subset primary `#3f8e44`, and the link text is black `#000000`, so the pair clears 4.5:1. The type is `Arial, sans-serif`. Padding is `16px 24px` from the email spacing steps. The corner is `0`. The label and `href` come from the caller, so the same control can show Spanish or English. A `target="_blank"` without `rel` gets `noopener noreferrer`. The component does not accept `style` or `className`. It does not send mail. Legacy chapter newsletters used `#006852` with white text; that green stays under [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94) and is not the EmailButton fill.

```tsx
import { EmailButton } from "@isc2-chapter-spain/ui";

<EmailButton href="https://www.isc2chapter-spain.com/ds">
  Ver el evento
</EmailButton>;
```

- `Link` in `packages/ui/src/components/atoms/link`. It navigates to a URL. The element is an anchor. `variant` is `default` (primary), `muted`, or `foreground`. The underline is on by default, so the link is not identified by color alone. `underline={false}` omits the utility rather than negating it, so the class string carries neither `underline` nor `no-underline`, and it is meant for whole-card, navigation and footer links that stay identifiable without color through their layout, a shaped surface or an icon, never for links inside running prose ([ADR 0009](docs/adr/0009-link-underline-opt-out.md)). The focus ring stays in both modes and uses the `ring` token. `asChild` renders the child element instead of an anchor. A `target="_blank"` without `rel` gets `noopener noreferrer`. shadcn has no Link export. Button `variant="link"` stays the quiet button. The component does not accept `style`.

```tsx
import { Link } from "@isc2-chapter-spain/ui";

<Link href="/ds">Catalog</Link>;
```

- `Badge` in `packages/ui/src/components/atoms/badge`. It labels a short status. The element is a span, so it is not in the tab order. `variant` is `default` (primary), `secondary`, `destructive`, `outline`, `ghost`, `link`, or `brand-dark`. Destructive text is white. `brand-dark` fills with the existing brand ramp step 700 so white text clears AA on white at about 8.04:1 (the issue quotes 7.94:1); white on brand-500 is 4.07:1 and fails. The focus ring uses the `ring` token when the badge is a link. `asChild` renders the child element instead of a span, and the child keeps its role. Hover color applies only when the element is an anchor. The component does not accept `style`.

```tsx
import { Badge } from "@isc2-chapter-spain/ui";

<Badge>New</Badge>;
```

- `Separator` in `packages/ui/src/components/atoms/separator`. It separates content. `orientation` is `horizontal` (default) or `vertical`. `decorative` defaults to true, so the element has `role="none"` and is not a separator control. `decorative={false}` sets `role="separator"`. A vertical semantic separator also sets `aria-orientation="vertical"`. The color is the border token. The rule is one pixel on the cross axis. A separator is not in the tab order. The component does not accept `style`. This is the only rule in the package, so `decorative` covers the purely visual break and no second decorative component ships.

```tsx
import { Separator } from "@isc2-chapter-spain/ui";

<Separator />;
```

- `Input` in `packages/ui/src/components/atoms/input`. It collects a single value. The element is a native input. `type` is forwarded. The border is the input token. Placeholder text uses `muted-foreground`. The focus ring uses the `ring` token. `disabled` fades the field and removes it from the tab order. `aria-invalid` turns the border destructive. The field needs an accessible name from the caller. The component does not accept `style`. Without a caller `data-slot` the element carries `data-slot="input"`, and a caller-supplied `data-slot` replaces it, the same way `Button`, `Link` and `Image` accept the caller's slot. shadcn Input has no variant enum.

```tsx
import { Input } from "@isc2-chapter-spain/ui";

<Input aria-label="Email" placeholder="Email" />;
```

- `Label` in `packages/ui/src/components/atoms/label`. It names a control. The element is a label. `htmlFor` matches the control id, so a click moves focus to that control. Text uses the foreground token. The label is not in the tab order and has no focus ring. A previous sibling with the `peer` class and `disabled` fades the label. The component does not accept `style`. shadcn Label has no variant enum.

```tsx
import { Input, Label } from "@isc2-chapter-spain/ui";

<Label htmlFor="email">Email</Label>;
<Input id="email" placeholder="ada@isc2.org" />;
```

- `Image` in `packages/ui/src/components/atoms/image`. It renders a plain image as one `<img>` with no wrapper. `src` and `alt` are required: an empty `alt` marks a decorative image and a non-empty one names it. `loading` defaults to `lazy` and `decoding` to `async`, and both are overridable, so an above-the-fold hero can ask for `loading="eager"`. `className` is forwarded untouched beside the two base classes. The element carries `data-slot="image"`, no default `width` or `height`, no aspect-ratio prop, no default source and no asset baked in. The component does not accept `style`.

```tsx
import { Image } from "@isc2-chapter-spain/ui";

<Image src="https://placehold.org/640x360" alt="Chapter meeting" />;
```

- `Card` in `packages/ui/src/components/atoms/card`. It groups a title, a description, body text, and actions. The parts are `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`. Every part is a div, so the title is not a heading and the surface is not in the tab order. The fill is the card token and the text is the card-foreground token. The border is the border token. `CardContent` and `CardFooter` use `pt-0` so their padding does not stack on the header. The component does not accept `style`. shadcn Card has no variant enum.

```tsx
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@isc2-chapter-spain/ui";

<Card>
  <CardHeader>
    <CardTitle>Chapter meeting</CardTitle>
  </CardHeader>
  <CardContent>Next session is open to members.</CardContent>
  <CardFooter>
    <Button type="button">Details</Button>
  </CardFooter>
</Card>;
```

- `DropdownMenu` in `packages/ui/src/components/atoms/dropdown-menu`. It opens a list of actions. The parts follow the shadcn menu: trigger, content, item, checkbox item, radio item, label, separator, shortcut, group, portal, submenu, and radio group. The panel uses the popover token and the border token. A focused item uses the accent token and the ring token. A bare trigger has the focus ring. The trigger ships a decorative caret, so it reads as a menu opener and not as a plain button: the mark is `aria-hidden` and adds no text to the accessible name. With `asChild` the mark joins the caller element's own children, because a slot takes a single child, so the caret appears in both paths without extra markup at the call site. The menu is closed until the trigger is pressed. Escape closes it. The components do not accept `style`. Open and close motion classes are omitted because this repo has no animation plugin.

```tsx
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@isc2-chapter-spain/ui";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button type="button">Account</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Profile</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>;
```

- `NavigationMenu` in `packages/ui/src/components/atoms/navigation-menu`. It is a row of links. A trigger opens a panel. A link navigates. The parts follow the shadcn menu: root, list, item, trigger, content, link, viewport, and indicator. The root renders the viewport. The panel uses the popover token and the border token. The panel stacks its destinations in one column with the gap and padding tokens, so each label gets a full row instead of inline text clipped by the panel edge. An in-panel link takes its chrome from `navigationMenuItemLinkStyle()`; the style carries padding, radius, hover, and focus but no display utility, because the panel stacks it as a flex item and a row link composes the trigger style instead. The expected markup is the story shape: `NavigationMenuContent` directly holding `NavigationMenuLink` children, each with `className={navigationMenuItemLinkStyle()}`. The trigger uses the background token, and hover and focus use the accent token and the ring token. The root names the landmark `Main`. The components do not accept `style`. Open and close motion classes are omitted because this repo has no animation plugin. The trigger mark is an inline chevron.

```tsx
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@isc2-chapter-spain/ui";

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Chapter</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/events">Events</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>;
```

- `Sheet` in `packages/ui/src/components/atoms/sheet`. It slides a dialog in from one edge. The parts follow the shadcn sheet: root, trigger, close, portal, overlay, content, header, footer, title, and description. `side` is `right` (default), `left`, `top`, or `bottom`. The panel uses the background and foreground tokens. The page behind it uses the foreground token at 80 percent. The close control is named Close and uses the ring token. A bare trigger has the focus ring. `asChild` keeps the child button and its slot. The sheet is closed until the trigger is pressed. Escape closes it. The components do not accept `style`. Open and close motion classes are omitted because this repo has no animation plugin. The close mark is an inline X.

```tsx
import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@isc2-chapter-spain/ui";

<Sheet>
  <SheetTrigger asChild>
    <Button type="button">Menu</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetTitle>Chapter</SheetTitle>
    <SheetDescription>The chapter meets in Madrid.</SheetDescription>
  </SheetContent>
</Sheet>;
```

- `RadioGroup` in `packages/ui/src/components/atoms/radio-group`. It chooses one value. The parts follow the shadcn radio group: the group and the item. The border and the checked mark use the primary token. The focus ring uses the ring token. Arrow keys move the selection. A disabled item stays in the group. Each item needs a name, from a label or `aria-label`. The components do not accept `style`. The mark is an inline circle.

```tsx
import { Label, RadioGroup, RadioGroupItem } from "@isc2-chapter-spain/ui";

<RadioGroup defaultValue="events" aria-label="Chapter">
  <RadioGroupItem value="events" id="events" />
  <Label htmlFor="events">Events</Label>
</RadioGroup>;
```

- `Tabs` in `packages/ui/src/components/atoms/tabs`. It switches between panels. The parts follow the shadcn tabs: root, list, trigger, and content. The list fills the parent width and the triggers share that width equally. A label longer than its share wraps inside the trigger, so the strip never grows or shrinks with the copy and no label is truncated, clipped, or moved into a `title`. The list has no fixed height: it grows with a wrapped label. The list uses the muted token. The selected tab uses the background and foreground tokens. The focus ring uses the ring token. Arrow keys move the selection. A disabled trigger stays in the list. The components do not accept `style`. The inactive panel is not mounted.

```tsx
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@isc2-chapter-spain/ui";

<Tabs defaultValue="events">
  <TabsList>
    <TabsTrigger value="events">Events</TabsTrigger>
    <TabsTrigger value="about">About</TabsTrigger>
  </TabsList>
  <TabsContent value="events">Next session is open to members.</TabsContent>
</Tabs>;
```

- `Textarea` in `packages/ui/src/components/atoms/textarea`. It collects a multiline value. The element is a native textarea. `rows` is forwarded. The border is the input token. Placeholder text uses `muted-foreground`. The minimum height is `min-h-16` on the spacing scale. The focus ring uses the `ring` token. `disabled` fades the field and removes it from the tab order. `aria-invalid` turns the border destructive. The field needs an accessible name from the caller. The component does not accept `style`. shadcn Textarea has no variant enum.

```tsx
import { Label, Textarea } from "@isc2-chapter-spain/ui";

<Label htmlFor="note">Note</Label>;
<Textarea id="note" placeholder="The chapter meets in Madrid." />;
```

- `Select` in `packages/ui/src/components/atoms/select`. It chooses one value. The parts follow the shadcn select: trigger, value, content, item, label, separator, and scroll buttons. The trigger border is the input token. Placeholder text uses `muted-foreground`. `size` is `default` or `sm`. The default trigger uses `h-9` and the small trigger uses `h-8`. The panel uses the popover token. The focus ring uses the `ring` token. `disabled` fades the trigger and removes it from the tab order. `aria-invalid` turns the border destructive. The trigger needs an accessible name from the caller. The components do not accept `style`. The check and the chevrons are inline.

```tsx
import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@isc2-chapter-spain/ui";

<Label htmlFor="chapter">Chapter</Label>;
<Select defaultValue="events">
  <SelectTrigger id="chapter">
    <SelectValue placeholder="Chapter" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="events">Events</SelectItem>
    <SelectItem value="about">About</SelectItem>
  </SelectContent>
</Select>;
```

- `Checkbox` in `packages/ui/src/components/atoms/checkbox`. It chooses a boolean value. The element is a checkbox button. The border is the input token. A checked box uses the primary fill and the primary-foreground mark. The focus ring uses the `ring` token. `disabled` fades the control and removes it from the tab order. `aria-invalid` turns the border destructive. `checked="indeterminate"` sets a mixed state. The control needs an accessible name from the caller. The component does not accept `style`. The mark is an inline check. shadcn Checkbox has no variant enum.
- `CartIcon` in `packages/ui/src/components/atoms/cart-icon`. It draws the confirmed cart (basket) glyph as one inline `svg`: `width` and `height` 20, `viewBox="0 0 100 100"`, `fill="none"`, and two `path` elements, the basket body and the handle, both with `fill-rule` and `clip-rule` `evenodd` and `class="fill-current"`, so the glyph paints with the inherited text color. It is decorative: `aria-hidden="true"`, `focusable="false"`, no `title` and no `role="img"`, because the owning control carries the accessible name. `className` replaces the default `size-5 shrink-0` utility pair. In Storybook the Docs Controls table offers a `size` select over the seven icon-scale steps (`size-3`, `size-4`, `size-5`, `size-6`, `size-8`, `size-10`, `size-12`), a story arg that composes `className` as `<step> shrink-0`; the atom's own default stays `size-5 shrink-0`. `SiteHeaderMiniCart` renders it in the trigger button (`data-slot="site-header-mini-cart-trigger"`) that opens the mini cart panel, while the close button keeps the cross. Icons stay inline SVG; the package ships no icon font, sprite or `atoms/icon`. The component does not accept `style` or any other prop.
- `TrashIcon` in `packages/ui/src/components/atoms/trash-icon`. It draws the confirmed delete (trash) glyph as one inline `svg`: `width` and `height` 24, `viewBox="0 0 20 20"`, `fill="none"`, and two `path` elements — the bin outline with `fill-rule` and `clip-rule` `evenodd`, and the lid — both painting with `fill-current`, so the glyph inherits `currentColor` from the control that renders it. The icon is decorative: `aria-hidden="true"`, `focusable="false"` and no `title`, because the owning control carries the accessible name. `className` replaces the default `size-6 shrink-0` utility pair; in Storybook the Docs Controls table offers a `size` select over the seven icon-scale steps (`size-3`, `size-4`, `size-5`, `size-6`, `size-8`, `size-10`, `size-12`), a story arg that composes `className` as `<step> shrink-0`, and the atom's own default stays `size-6 shrink-0`. `SiteHeaderMiniCart` renders it in the remove-product button (`data-slot="site-header-mini-cart-remove"`), while the close button keeps the cross. Icons stay inline SVG; the package ships no icon font, sprite or `atoms/icon`. The component does not accept `style` or any other prop.
- `CertificationIcon` in `packages/ui/src/components/atoms/certification-icon`. It paints the generic certification frame from the base asset: one `svg` with `viewBox="0 0 225 225"`, two `path` elements carrying the asset's own path data verbatim (outer box x 43.5..181.5, y 42.5..176 with corner radius 24.5; inner window x 56..169, y 56.5..164 with corner radius 13; right gap at y 112.5..122 and bottom gap at x 112.5..122), three `path` bands for the inner-face shadow and two shadow ellipses under the bottom stroke at y 176. Two `linearGradient` definitions, each with ids unique per rendered instance, paint it: a top-to-bottom face gradient (white at both ends, the muted neutral at offset 0.48) and a diagonal edge gradient (light border neutral, white at offset 0.42, darker ring neutral) that strokes every edge of the silhouette at `stroke-width` 1.2. All stops read token custom properties, so no raw value enters the atom, and the edge scales with the 225 grid: full weight on a large render, a sub-pixel hairline at the default icon size. The inner-face shadow darkens the top and both side bands and the inner edge of the fragment's vertical leg and leaves the bottom band clean (three stacked `fill-foreground/5` bands, one unit further from the inner contour than the last); the base shadow is two ellipses under the bottom stroke only (`fill-foreground/40` for the thin under-edge and `fill-foreground/8` for the faint tail), plain shapes with no filter, clip path or mask, so the mark reads on white, dark and colored surfaces and a caller `className` only sets size or layout; the fragment alone reads `var(--certification-<id>)`, the custom property the token build emits for the nine certification colors, so no token value or alias is added (ADR 0015). `certification` is required and accepts only `cc`, `sscp`, `cissp`, `ccsp`, `cgrc`, `csslp`, `issap`, `issep` and `issmp`; the atom owns that union and a test asserts it equals `certificationIds` from the certification header module. The icon is decorative: `aria-hidden="true"`, `focusable="false"`, no `title` and no `role="img"`, so a page that relies on the certification names it in text. `data-slot` defaults to `certification-icon` and `className` replaces the default `size-6 shrink-0` pair; in Storybook the Docs Controls table offers a `size` select over the seven icon-scale steps (`size-3`, `size-4`, `size-5`, `size-6`, `size-8`, `size-10`, `size-12`), a story arg that composes `className` as `<step> shrink-0`, and the atom's own default stays `size-6 shrink-0`; the component takes no `style`, `width` or `height` prop and no accessible name. Storybook stories live under `atoms/CertificationIcon` (`atoms-certificationicon--default`, `atoms-certificationicon--all-certifications`, `atoms-certificationicon--on-surfaces`).

```tsx
import { Checkbox, Label } from "@isc2-chapter-spain/ui";

<Checkbox id="member" />;
<Label htmlFor="member">Member</Label>;
```

Molecules:

- `ButtonGroup` in `packages/ui/src/components/molecules/button-group`. It groups related chapter actions. The element is a group of buttons in a row with `gap-2`. It composes `Button`. The group name and each action label come from the caller, so the same group can show Spanish or English. Each action is `type="button"`, so the group does not submit a surrounding form. `variant` is forwarded to the button. `disabled` fades that action and removes it from the tab order. The focus ring uses the `ring` token. The component does not accept `style`. It does not open a menu.

```tsx
import { ButtonGroup } from "@isc2-chapter-spain/ui";

<ButtonGroup
  label="Event actions"
  actions={[{ label: "Register" }, { label: "Details", variant: "outline" }]}
/>;
```

- `CheckboxField` in `packages/ui/src/components/molecules/checkbox-field`. It records one boolean choice under a label. It composes `Checkbox` and `Label`. The label, the hint, and the error come from the caller, so the same field can show Spanish or English. The checkbox and the label sit in a row. The hint uses the muted text color. An error sets `aria-invalid`, describes the checkbox, and uses the destructive text color. An unchecked invalid box shows the destructive border. A checked box uses the primary fill. `disabled` fades the checkbox and removes it from the tab order. The component does not accept `style`. It does not submit a form.

```tsx
import { CheckboxField } from "@isc2-chapter-spain/ui";

<CheckboxField
  id="consent"
  name="consent"
  label="I accept the code of conduct."
  hint="You can withdraw it at any time."
/>;
```

- `ContentCard` in `packages/ui/src/components/molecules/content-card`. It shows one insight or event. The element is an article around a card. It composes `Card`, `Badge`, and `Link`. The badge, the title, the text, and the link come from the caller, so the same card can show Spanish or English. The title is an `h2`. The badge defaults to the secondary fill. The link keeps the focus ring. The card is at most `max-w-sm`. The component does not accept `style`.

```tsx
import { ContentCard } from "@isc2-chapter-spain/ui";

<ContentCard
  badge="Event"
  title="Chapter meeting in Madrid"
  text="The chapter meets in Madrid."
  href="/events/madrid"
  linkLabel="View the event"
/>;
```

- `EmailNewsList` in `packages/ui/src/components/molecules/email-news-list`. It is a table-safe newsletter news list. The root is a presentation table. Each item is a bulleted row with a linked label. The optional title, bullets, and links use foreground `#0a0a0a`, so the text clears 4.5:1 on a white message background. The type is `Arial, sans-serif`. Row gap is `8px` from the email spacing steps. The title, labels, and hrefs come from the caller, so the same list can show Spanish or English. The component does not accept `style` or `className`. It does not send mail. Legacy chapter newsletters used `#006852`; that green stays under [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94) and is not an EmailNewsList color.

```tsx
import { EmailNewsList } from "@isc2-chapter-spain/ui";

<EmailNewsList
  title="Enlaces"
  items={[
    {
      label: "Próximo encuentro",
      href: "https://www.isc2chapter-spain.com/events",
    },
  ]}
/>;
```

- `EmailPostCard` in `packages/ui/src/components/molecules/email-post-card`. It is a table-safe newsletter story card. The root is a presentation table with one cell. The cell fill is the email subset background `#ffffff`, the border is `#e5e5e5`, and the title and excerpt use foreground `#0a0a0a`, so the text clears 4.5:1. The type is `Arial, sans-serif`. Padding is `16px` from the email spacing steps. The corner is `0`. The image `src`, meaningful `alt`, title, excerpt, destination `href`, and CTA label come from the caller, so the same card can show Spanish or English. The image links to the same destination as the CTA. The CTA composes `EmailButton`. The image is a slot; this package does not ship story assets. The component does not accept `style` or `className`. It does not send mail. Legacy chapter newsletters used `#006852`; that green stays under [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94) and is not an EmailPostCard fill beyond the composed EmailButton primary.

```tsx
import { EmailPostCard } from "@isc2-chapter-spain/ui";

<EmailPostCard
  imageSrc="https://www.isc2chapter-spain.com/story.png"
  imageAlt="Chapter meetup"
  title="Próximo encuentro"
  excerpt="Únete al siguiente evento del capítulo en Madrid."
  href="https://www.isc2chapter-spain.com/events"
  ctaLabel="Leer más"
/>;
```

- `EmailShareRow` in `packages/ui/src/components/molecules/email-share-row`. It is a table-safe newsletter share row. The root is a presentation table. Each item is an `EmailButton` for a generic share URL. The optional title uses foreground `#0a0a0a`. The type is `Arial, sans-serif`. Gap between buttons is `8px` from the email spacing steps. The title, labels, and hrefs come from the caller, so the same row can show Spanish or English. Destinations are plain share URLs; this is not LinkedIn creative production. The component does not accept `style` or `className`. It does not send mail. Legacy chapter newsletters used `#006852`; that green stays under [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94) and is not an EmailShareRow fill beyond the composed EmailButton primary.

```tsx
import { EmailShareRow } from "@isc2-chapter-spain/ui";

<EmailShareRow
  title="Compartir"
  items={[
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
    },
  ]}
/>;
```

- `EventCard` in `packages/ui/src/components/molecules/event-card`. It shows one event as a whole-card link with a raised white panel, a centred square image, a top-left badge, a two-line title, and labelled detail rows. The element is one anchor, so the card has a single focusable target and the badge and rows are not interactive. The anchor is the `Link` atom without underline and the image is the `Image` atom. The card layout, radius and text colour carry the important marker so the card keeps its raised panel where the link base prefers `inline`, `rounded-sm` and `text-primary`, and the image pins `max-w-none` so the 272 box is not capped by the image base's `max-w-full`. The image is a 272 by 272 box that covers its slot, loads lazily, decodes asynchronously, and keeps `imageAlt` required; pass an empty string for a decorative image. The badge composes `Badge` and defaults to `brand-dark`, the dark brand step whose white text clears AA on white; the badge wrapper wraps when the label grows. Detail rows are a `dl` with `dt` keys and `dd` values, never `label`. The title clamps to two lines and sits below the positioned image through a spacer derived from the image height plus its top offset, so the title aligns to the bottom of the padded area. `headingLevel` renders the title as that heading tag; omit it to keep the card out of the outline when an ancestor already names the section. `external` adds `target="_blank"` and `rel="noopener noreferrer"`; internal links carry neither. Long titles and values wrap without breaking the card. The title, badge, details, and image come from the caller, so the same card can show Spanish or English. The component does not accept `style`. It does not own the grid or the tab bar.

```tsx
import { EventCard } from "@isc2-chapter-spain/ui";

<EventCard
  href="https://cvent.me/example"
  title="Security Congress 2027"
  imageSrc="/images/security-congress.jpg"
  imageAlt="Audience at the chapter congress"
  badgeLabel="Event"
  badgeVariant="brand-dark"
  details={[
    { label: "Event Location", value: "TBD" },
    { label: "Date", value: "October 11 - 13, 2027" },
  ]}
  external
/>;
```

- `EventCategoryTabs` in `packages/ui/src/components/molecules/event-category-tabs`. It is one horizontal category bar over its panels. It composes the `Tabs` atom with at least one category. The labels, items, and panel content come from the caller, so the same bar can show Spanish or English. The first category is selected by default, or the caller can pass another existing id. Every tab stays enabled; the selected tab is marked with `aria-selected` and a primary border, never `disabled`. Each tab points at a real panel and each panel points back at its tab. The tab list is a plain `div` with the `tablist` role, not a `nav` landmark. The row stays on one line with horizontal overflow; triggers never wrap. Arrow keys, Home, and End move focus and selection through the tabs. The reference `cta` class maps to the house small semibold trigger text, `rounded-tag` maps to `rounded-full`, and `!border-isc2-green` maps to the semantic primary border token. The component does not accept `style`. It does not own event cards or filtering.

```tsx
import { EventCategoryTabs } from "@isc2-chapter-spain/ui";

<EventCategoryTabs
  categories={[
    { id: "in-person", label: "In-Person Events", items: [madridEvent] },
    { id: "virtual", label: "Virtual Events", items: [onlineEvent] },
  ]}
  renderPanel={(category) => <EventGrid items={category.items} />}
/>;
```

- `InputField` in `packages/ui/src/components/molecules/input-field`. It collects one form value under a label. It composes `Label` and `Input`. The label, the hint, and the error come from the caller, so the same field can show Spanish or English. The hint uses the muted text color. An error sets `aria-invalid`, describes the input, uses the destructive text color, and the input shows the destructive border. `disabled` fades the input and removes it from the tab order. The component does not accept `style`. It does not submit a form.

```tsx
import { InputField } from "@isc2-chapter-spain/ui";

<InputField
  id="name"
  name="name"
  label="Name"
  hint="As it appears on the certificate."
  error="The name is required."
/>;
```

- `InsightCard` in `packages/ui/src/components/molecules/insight-card`. It shows one insight as a whole-card link with an image, a date, and a title. The element is one anchor, so the card has a single focusable target. The anchor is the `Link` atom without underline, painted `text-inherit`, and the thumbnail is the `Image` atom; the row and the colour carry the important marker so the card keeps its `flex` layout and the surrounding text colour where the link base prefers `inline` and `text-primary`. The row lays the thumbnail beside the text on small screens and stacks it above the text from `md`. The image fills a square box with `object-cover`, `loading="lazy"`, and `decoding="async"`. The date is a `time` element with the caller's ISO `dateTime`, so it stays out of the document outline. The accessible name comes from the card content in DOM order: the date, the optional category, and the title, without the bullet or the thumbnail; the thumbnail is hidden from the name and its `alt` stays on the image ([ADR 0013](docs/adr/0013-insight-card-name-follows-content-order.md)). The optional category follows the date after a bullet that is hidden from assistive tech. The title clamps to two lines visually and stays whole in the accessible name. `separator` adds the top rule a stacked list of cards shows on small screens, and the caller decides which cards carry it. The title, the formatted date, the ISO value, the category, and the image come from the caller, so the same card can show Spanish or English. The card carries no heading element, no nested interactive element, and no `style`.

```tsx
import { InsightCard } from "@isc2-chapter-spain/ui";

<InsightCard
  href="/insights/2026/12/encuentro-madrid"
  title="Annual chapter meeting in Madrid"
  imageSrc="/images/encuentro.png"
  imageAlt="Annual chapter meeting in Madrid"
  date="December 4, 2026"
  dateTime="2026-12-04"
  category="Article"
  separator
/>;
```

- `NavDropdown` in `packages/ui/src/components/molecules/nav-dropdown`. It is one chapter navigation item that opens a flat disclosure panel of links. The outer element is a `relative` `w-fit` wrapper holding the trigger and the panel. The trigger is a native `button` with `aria-haspopup="menu"`, `aria-controls` and `aria-expanded`, labelled by the caller, and it paints its own caret as an inline SVG that points down when closed and flips when open. The panel renders only while open: a `menu` named by the trigger, holding each destination as a `Link` without underline with the `menuitem` role, so every item exposes `data-slot="link"`; its row and colour carry the important marker so the item keeps its `flex` layout and inherited colour where the link base prefers `inline` and `text-primary`. The trigger and each link come from the caller, so the same item can show Spanish or English. `Enter` and `Space` toggle the panel, `ArrowDown` and `ArrowUp` move between the items and wrap, `Home` and `End` jump to the first and last item, `Escape` closes the panel and returns focus to the trigger, and `Tab` closes it. An outside press closes the panel without moving focus. Without `open` the molecule keeps its own state and reports changes through `onOpenChange`; passing `open` makes it controlled, and `defaultOpen` starts it open. The grouped mega panel is not part of this molecule: `SiteHeaderMenu` renders it. The component does not accept `style`.

```tsx
import { NavDropdown } from "@isc2-chapter-spain/ui";

<NavDropdown
  label="Events"
  items={[
    { label: "Upcoming", href: "/events" },
    { label: "Archive", href: "/events/archive" },
  ]}
/>;
```

- `PromoBar` in `packages/ui/src/components/molecules/promo-bar`. It is one full-width promotional card: a container holding the scrim, background image, heading, description and white CTA pill, in that order. Mobile is a square card with the text on the bottom; from `sm` it is a centred row whose height follows the content. Hover changes shadow and scale over 500ms, and reduced-motion disables both. The heading text is the only link in the card: the anchor from the `Link` atom without underline wraps the title and stretches an overlay over the whole card, so the accessible name is the visible title, a click anywhere in the card follows the link, and the description stays a paragraph outside the anchor. The CTA pill stays presentational: a `span` marked `aria-hidden` and `pointer-events-none`, so the overlay below it takes the click. Focus rings the whole card through the `has-[:focus-visible]` ring classes on the container, which match while the title anchor inside it has keyboard focus, and the anchor keeps its own focus ring. The trade-off, recorded in ADR 0011, is that the overlay swallows pointer text selection of the description. The background image is the `Image` atom, and the CTA pill takes its classes from `buttonVariants` with variant `outline` and size `lg`, exposed as `promoBarCtaVariants`. The card's layout, radius and transition carry the important marker, the container keeps `id`, `className` and `data-slot="promo-bar"`, and the anchor publishes `data-slot="promo-bar-link"`. Pass `imageAlt=""` only when the image is decorative. Every string and the image source come from the caller, so the same card can show Spanish or English. The component uses the muted surface, renders the card only — the page owns the surrounding grid and gutter — and does not accept `style`. The former notice-strip props (`label`, `message`, `linkLabel`, `actionLabel`, `onAction`) were removed. Page demos keep the `https://placehold.org/1440x290` placeholder and the component ships no default image, and the stories are the one documented exception: they pass the committed chapter photo `packages/ui/src/assets/promo/cyber-leadership-linkedin-call-out.jpg` through a bundler asset import, with no remote, CDN or Sitecore URL.

```tsx
import { PromoBar } from "@isc2-chapter-spain/ui";

<PromoBar
  href="/training/enterprise-solutions"
  title="Strengthen Your Cybersecurity Team"
  description="Unlock your team's potential by partnering with ISC2 for your team's certification training and ongoing professional development."
  ctaLabel="Learn More"
  imageSrc="/training-banner.jpg"
  imageAlt="A mentor and a mentee using a tablet in an office"
/>;
```

- `QuizStep` in `packages/ui/src/components/molecules/quiz-step`. It shows one quiz question and a continue button. It composes `RadioField` and `Button`. The question, each choice, the hint, the error, and the button text come from the caller, so the same step can show Spanish or English. Continue stays off until a choice exists. The button is `type="button"`, so the step does not submit a surrounding form. The hint uses the muted text color. An error sets `aria-invalid` on the question, describes it, and uses the destructive text color. `disabled` fades the choices and the button and removes them from the tab order. The component does not accept `style`. It does not score the answer or move to another step.

```tsx
import { QuizStep } from "@isc2-chapter-spain/ui";

<QuizStep
  id="format"
  name="format"
  question="How do you want to attend?"
  hint="Choose one option."
  actionLabel="Next"
  options={[
    { value: "in-person", label: "In person" },
    { value: "online", label: "Online" },
  ]}
/>;
```

- `RadioField` in `packages/ui/src/components/molecules/radio-field`. It chooses one value under a group label. It composes `RadioGroup` and `Label`. The group name, each choice, the hint, and the error come from the caller, so the same field can show Spanish or English. Each choice is named by its label. `ArrowDown` selects the next choice. The hint uses the muted text color. An error sets `aria-invalid` on the group, describes the group, and uses the destructive text color. The radio border stays the primary token. A disabled choice cannot be selected. The component does not accept `style`. It does not submit a form.

```tsx
import { RadioField } from "@isc2-chapter-spain/ui";

<RadioField
  id="format"
  name="format"
  label="Format"
  hint="Choose how you will attend."
  defaultValue="in-person"
  options={[
    { value: "in-person", label: "In person" },
    { value: "online", label: "Online" },
  ]}
/>;
```

- `SearchGuidance` in `packages/ui/src/components/molecules/search-guidance`. It is the guidance row of an opened search panel: three labelled groups for search tips, recommended destinations, and quick access links. Each group is a `section` labelled by a non-focusable, non-heading label so the page heading outline does not change, followed by a list: the tips are plain text in a bulleted list, and both link lists render `li > a` with the decorative chevron on the quick access links. Each link is the `Link` atom in the foreground variant without underline, and its row carries the important marker so the link keeps its `flex` layout where the link base prefers `inline`. A group whose list is empty is not rendered. Below `md` the groups stack and swap visual order to quick access, tips, recommended, while the DOM order stays tips, recommended, quick at every width. Every string comes from the caller, so the same row can show Spanish or English. Links marked `external: true` open in a new browsing context with `rel="noopener noreferrer"`. The component does not accept `style`.

- `SearchField` in `packages/ui/src/components/molecules/search-field`. It collects a chapter query. The element is a search landmark around a form. It composes `Label`, `Input`, and `Button`. The label, the placeholder, and the submit text come from the caller, so the same field can show Spanish or English. The label stays in the accessibility tree and is clipped from sight, so the field has an accessible name without a visible caption above the input, and the placeholder plus the submit button are the visible affordances. The input type is `search` and the default name is `q`. `regionLabel`, when supplied, names the search landmark; without it the landmark stays unnamed. Submit calls `onSearch` with the current query and does not navigate. `disabled` fades the input and the button and removes them from the tab order. The component does not accept `style`. It does not call a backend.

```tsx
import { SearchField } from "@isc2-chapter-spain/ui";

<SearchField
  id="chapter-search"
  label="Search"
  placeholder="Events, pages…"
  submitLabel="Search"
/>;
```

- `SiteSearchForm` in `packages/ui/src/components/molecules/site-search-form`. It is the header search input and submit row of the extracted `SiteSearch`. It is a `form` with the `search` landmark role, and it composes the `Button` and `Input` atoms. The form is `w-full relative flex items-center`; the magnifier submit button sits inside the left edge, carries an `aria-label` from `submitLabel` (default `Search`), and stays disabled while the query is empty. The input is `type="text"` named `q` with the reference input styling, `enterkeyhint="search"`, `maxlength` 512 by default, `autocomplete`, `autocorrect`, and `autocapitalize` off, `spellcheck` false, and `aria-autocomplete` from `autocomplete` (default `both`). Its placeholder doubles as its accessible name and defaults to `Search ISC2...`. A clear button appears only while the query is non-empty, uses `clearLabel` (default `Clear search query`) as its accessible name, clears the query, and returns focus to the input. The form is uncontrolled with internal state by default; passing `value` and `onChange` controls it, with `defaultValue` setting the initial uncontrolled query. Submit calls `onSubmit` with the current query, and the form only prevents native navigation when `action` is empty. Strings and callbacks come from the caller, so the form can show Spanish or English. `SearchField` stays a separate component for pages that collect a chapter query. The component does not accept `style` and does not call a backend.

```tsx
import { SiteSearchForm } from "@isc2-chapter-spain/ui";

<SiteSearchForm
  placeholder="Search ISC2..."
  submitLabel="Search"
  clearLabel="Clear search query"
  action="/search"
  onSubmit={(query) => {
    console.log(query);
  }}
/>;
```

- `SiteHeaderMenuInfo` in `packages/ui/src/components/molecules/site-header-menu-info`. It is the optional title and description block that opens the left side of a `SiteHeaderMenu`. The block is a flex column with no fixed width, so it grows with its grid cell. The title is always a level-two heading with the `body-l` class, and the description is a paragraph with the `body-s mt-2` classes under it; the legacy reference used an `h3`, and the confirmed decision unifies every menu block title to `h2`. Both strings come from the caller, so the same block can show Spanish or English, and the block may be omitted entirely when the menu does not need it. The component is static markup with no hooks and no client runtime, carries no icon, image, or link, and owns no open or close behavior. It does not accept `style`.

```tsx
import { SiteHeaderMenuInfo } from "@isc2-chapter-spain/ui";

<SiteHeaderMenuInfo
  title="Learning"
  description="ISC2 helps you and your team stay ahead of today's most in-demand cybersecurity skills"
/>;
```

- `SiteHeaderIconSubmenu` in `packages/ui/src/components/molecules/site-header-icon-submenu`. It is a grid of icon links inside a `SiteHeaderMenu`. The title is optional: when given it renders as an uppercase level-two heading with the eyebrow classes (`text-xs`, `tracking-wide`, `text-muted-foreground`, `uppercase`), matching `SiteHeaderTextSubmenu`, and when omitted no heading element is rendered. The items render as a two-column `<ul>` grid with one `<li>` and one `Link` per entry, in the given order, with no `target` and no `rel`. Each item is a `Link` without underline that takes the `foreground` text color at rest and hovers to `text-link-blue` (`#227cb4`); the focus ring is two pixels of the `primary` green (`focus-visible:ring-primary!` over the atom ring). An item's `icon` is either a shipped icon atom rendered as given (`CertificationIcon`, `CartIcon` or `TrashIcon`) or an image `{ src, alt }` rendered as a plain `<img>` with `object-contain` and 68px dimensions; ad-hoc inline SVG placeholders are not the documented usage. The item title uses `w-full` and the description uses `body-s`, `text-muted-foreground`, and `line-clamp-2`; the caller supplies every string. The component owns no open or close logic, has no external links or per-item actions, is static markup with no hooks and no client runtime, and does not accept `style`.

```tsx
import { SiteHeaderIconSubmenu } from "@isc2-chapter-spain/ui";

<SiteHeaderIconSubmenu
  title="Online Self-Paced Courses"
  items={[
    {
      icon: { src: "/images/cc.svg", alt: "" },
      title: "CC",
      description: "Cybersecurity Foundations",
      href: "/training/online-self-paced/cc-online-self-paced",
    },
  ]}
/>;
```

- `SiteHeaderTextSubmenu` in `packages/ui/src/components/molecules/site-header-text-submenu`. It is a titled vertical list of plain links inside a `SiteHeaderMenu`. It composes `Link` without underline. The title is an uppercase level-two heading with the eyebrow classes (`text-xs`, `tracking-wide`, `text-muted-foreground`, `uppercase`) and the links render in a vertical `<ul>` with one `<li>` and one plain anchor per destination, in the given order, with no `target` and no `rel`. Each link is a block row with no horizontal padding and the `py-1` step, takes the `foreground` text color at rest, and hovers to `text-link-blue` (`#227cb4`); the focus ring is two pixels of the `primary` green (`focus-visible:ring-primary!` over the atom ring). The legacy reference used an `h3`, and the confirmed decision unifies every menu block title to `h2`. The title, links, and labels come from the caller, so the same block can show Spanish or English. It owns no open or close logic and no grid placement, has no external links, descriptions, icons, or chevrons, is static markup with no hooks and no client runtime, and does not accept `style`.

```tsx
import { SiteHeaderImageCta } from "@isc2-chapter-spain/ui";

<SiteHeaderImageCta
  href="/professional-development/ai-security-academy"
  title="New: ISC2 AI Security Academy"
  linkText="Explore Flexible Learning"
  image={{ src: "/images/ai-security-academy.jpg", alt: "" }}
/>;
```

- `SiteHeaderImageCta` in `packages/ui/src/components/molecules/site-header-image-cta`. It is the optional square background-image link block of a `SiteHeaderMenu`. The whole block is one `Link` anchor without underline so there is a single focusable target, and `titleAs` chooses the title heading tag (default `h2`). The block composes `Image` with `object-cover`, a sibling overlay span with `bg-gradient-to-t from-black-100` and Tailwind's default 0% and 100% gradient stops, and a bottom text block holding the title and CTA label with `text-white-00`. The overlay and block resolve their colors from the semantic `black-100`, `dark-blue`, and `white-00` tokens, and the reference utilities (`max-w-246`, `max-h-246`, `w-214`, `tracking-promo-banner-heading`, `tracking-promo-banner-link`, `cta`, `with-chevron`, and `focus-underline-dark-green`) live in `packages/ui/src/styles/utilities.css`. The component owns no grid placement, has no external links or actions, is static markup with no hooks and no client runtime, and does not accept `style`.

```tsx
import { SiteHeaderTextSubmenu } from "@isc2-chapter-spain/ui";

<SiteHeaderTextSubmenu
  title="Build New Expertise"
  links={[
    { label: "Explore Education", href: "/professional-development" },
    { label: "Certifications", href: "/certifications" },
  ]}
/>;
```

- `SelectField` in `packages/ui/src/components/molecules/select-field`. It chooses one value under a label. It composes `Label` and `Select`. The label, each choice, the hint, and the error come from the caller, so the same field can show Spanish or English. The trigger fills the field. The hint uses the muted text color. An error sets `aria-invalid`, describes the trigger, uses the destructive text color, and the trigger shows the destructive border. The option list uses the popover fill. `disabled` fades the trigger and removes it from the tab order. The component does not accept `style`. It does not submit a form.

```tsx
import { SelectField } from "@isc2-chapter-spain/ui";

<SelectField
  id="format"
  name="format"
  label="Format"
  hint="Choose how you want to attend."
  placeholder="Choose a format"
  options={[
    { value: "in-person", label: "In person" },
    { value: "online", label: "Online" },
  ]}
/>;
```

- `TextareaField` in `packages/ui/src/components/molecules/textarea-field`. It collects a multiline value under a label. It composes `Label` and `Textarea`. The label, the hint, and the error come from the caller, so the same field can show Spanish or English. The hint uses the muted text color. An error sets `aria-invalid`, describes the textarea, uses the destructive text color, and the textarea shows the destructive border. `rows` sets the visible line count. `disabled` fades the textarea and removes it from the tab order. The component does not accept `style`. It does not submit a form.

```tsx
import { TextareaField } from "@isc2-chapter-spain/ui";

<TextareaField
  id="message"
  name="message"
  label="Message"
  hint="Tell us how we can help."
  rows={4}
/>;
```

Organisms:

- `SiteHeaderMenu` in `packages/ui/src/components/organisms/site-header-menu`. It is the header menu panel inside `SiteHeader`. It accepts the menu blocks as children (`SiteHeaderMenuInfo`, `SiteHeaderTextSubmenu`, `SiteHeaderIconSubmenu`, and `SiteHeaderImageCta` in any combination and order), renders them in a grid with `gap-5 p-8 pt-0`, and places the optional info block first and the optional image CTA last in the last column with `justify-end`; both optional blocks can be omitted. `columns` sets the column count (`repeat(N, 1fr)`), defaults to the child count, and is capped at six. The panel is absolutely positioned below the header, overlays the page, takes its border only from the header, and uses no animation. Closed, it is `display: none` with no space in the header box. An outside press, Escape, or a change of `routeKey` closes it, and it renders no trigger, close button, or ARIA association with a trigger. Without `open` it keeps its own closed state and reports changes through `onOpenChange`; passing `open` makes it controlled. `label` is the accessible name of the panel. The component does not accept `style`.

```tsx
import { useState } from "react";
import {
  SiteHeaderMenu,
  SiteHeaderMenuInfo,
  SiteHeaderImageCta,
  SiteHeaderTextSubmenu,
} from "@isc2-chapter-spain/ui";

const [open, setOpen] = useState(false);

<SiteHeaderMenu
  open={open}
  onOpenChange={setOpen}
  routeKey="/"
  columns={3}
  label="Main menu"
>
  <SiteHeaderMenuInfo title="Explore ISC2" description="Find your path." />
  <SiteHeaderTextSubmenu
    title="Certifications"
    links={[{ label: "Certifications overview", href: "/certifications" }]}
  />
  <SiteHeaderImageCta
    href="/ai-security"
    title="AI Security Academy"
    linkText="Explore"
    image={{ src: "/cta.jpg", alt: "" }}
  />
</SiteHeaderMenu>;
```

- `SiteHeaderMiniCart` in `packages/ui/src/components/organisms/site-header-mini-cart`. It is the header cart trigger and its slide-in panel. The trigger is a ghost icon Button with the inline cart SVG, `aria-label="cart"` (or `cart <count>` when the badge is visible), `aria-expanded`, and a count badge that is hidden at 0, shows the count up to 99, and caps at `99+`. The panel is a `role="dialog"` named `Mini cart` with `aria-modal="true"`; it is fixed over the page and hidden with `display: none` when closed. The sheet uses the semantic `background`, `muted`, `border`, and `muted-foreground` tokens and the reference utilities `max-w-8xl`, `h-dynamic-screen`, `w-547`, `z-modal-overlay`, `shadow-mini-cart-footer`, and `headline-s`. The header shows `Your Minicart` and a close Button with `aria-label="Close"` and `title="Close"`; each item renders an image, name, price, link to its `href`, and a delete Button with `aria-label="Delete product"` that calls `onRemoveItem(id)`. The footer shows the caller's `subtotal`, `taxes`, and `total` under `Subtotal`, `Taxes`, and `Total`, the `Go to Cart & Checkout` CTA (a Link when `checkout.href` is given, a Button when only `checkout.onCheckout` is given), and `Taxes will be calculated as part of checkout.`. An outside press, Escape, a change of `routeKey`, the close button, or the trigger closes the panel; closing returns focus to the trigger. Without `open` it keeps its own closed state and reports changes through `onOpenChange`; passing `open` makes it controlled. `count`, `items`, the formatted amounts, and every label come from the caller. It does not accept `style`.

```tsx
import { SiteHeaderMiniCart } from "@isc2-chapter-spain/ui";

<SiteHeaderMiniCart
  count={2}
  items={[
    {
      id: "cc",
      href: "/courses/cc",
      name: "Certified in Cybersecurity training kit",
      price: "$ 249.00",
      image: { src: "/cc.png", alt: "Certified in Cybersecurity training kit" },
    },
  ]}
  subtotal="$ 249.00"
  taxes="$ 0.00"
  total="$ 249.00"
  onRemoveItem={(id) => removeFromCart(id)}
  checkout={{ href: "/cart" }}
  routeKey="/"
/>;
```

- `SiteSearch` in `packages/ui/src/components/organisms/site-search`. It is the header search panel. It composes `SiteSearchForm` and `SearchGuidance`; the guidance columns stay visible for empty and non-empty queries. The panel spans the header width, sits below the header box with absolute positioning so the header height never grows, and overlays the page behind it. Closed, it is `display: none` and takes no space; the component renders no close button. An outside press, Escape, or a change of `routeKey` closes the panel. Opening focuses the search input, and closing returns focus to the element named by `triggerRef`. Without `open` the panel keeps its own closed state and reports changes through `onOpenChange`; passing `open` makes it controlled. `placeholder`, `initialQuery`, `submitLabel`, `clearLabel`, `action`, and `onSubmit` are forwarded to `SiteSearchForm`, and `guidanceItems` is spread onto `SearchGuidance`. The component does not accept `style`.

```tsx
import { useRef, useState } from "react";
import { SiteSearch } from "@isc2-chapter-spain/ui";

const triggerRef = useRef<HTMLButtonElement>(null);
const [open, setOpen] = useState(false);

<SiteSearch
  open={open}
  onOpenChange={setOpen}
  triggerRef={triggerRef}
  routeKey="/"
  action="/search"
  guidanceItems={{
    tipsLabel: "Try The Following",
    tips: ["Check your spelling and try again."],
    recommendedLabel: "ISC2 Recommends",
    recommended: [{ label: "ISC2 Certifications", href: "/certifications" }],
    quickLabel: "Quick Access",
    quickLinks: [{ label: "My Courses", href: "/courses" }],
  }}
/>;
```

- `SiteHeaderUtilityBar` in `packages/ui/src/components/organisms/site-header-utility-bar`. It is the dark utility tab the header paints over its navigation row. The wrapper is absolute at the top edge of the header (`top-0`, `z-10`) and right aligned from `sm` (`sm:right-12`, `md:right-16`), spanning the gutters below `sm` (`max-sm:left-4`, `max-sm:right-4`). The tab paints the dark surface token (`bg-foreground`) with `text-white-00`, rounds only its bottom corners (`rounded-b-lg`), carries no border and is `max-sm:w-full`. Inside, one row (`flex`, `items-center`, `justify-around` capped at `max-sm:max-w-400` and centred below `sm`, `sm:justify-normal`) holds the items in order: the optional `utilityCta` slot, the injected `search` slot (hidden below `sm`) and the cart group the bar owns. The bar renders that group itself: the optional currency `Select` (`currency.label` as its accessible name, default `Currency`, plus `currency.value`, `currency.options` and `currency.onChange`) and the `SiteHeaderMiniCart` it composes from the `cart` mini cart props, typically `count`, `items`, `subtotal`, `taxes`, `total`, `onRemoveItem` and `checkout`. Currency comes first. `showCart` defaults to `true`; `false` drops the currency select and the mini cart together. The first item carries `first:rounded-bl-lg`. The CTA slot paints no color of its own, so a caller node that sets its own text color has to read on the dark surface, for example `Link` with `className="text-white-00"`. The bar owns no state: the header owns the open state of the panels. The component does not accept `style`.
- `SiteHeader` in `packages/ui/src/components/organisms/site-header`. It is the chapter header. The element is a sticky header landmark at `top-0` with `z-index` 1001, the page background and the bottom border; the border lives on the header element, never on the panels. Composition is by slots. Inside the header, a relative wrapper holds, in this order, the `SiteHeaderUtilityBar`, the nav, the search panel and one menu panel per menu entry. The header injects the search icon `Button` named by `searchLabel` and forwards `currency`, `cart`, `utilityCta` and `showCart` to the bar, which owns the cart group. `cart` takes the mini cart props, not a node, and the header never builds the currency select itself. The nav keeps `p-8` and stacks the brand slot and the menu triggers in a column below `md`, then lays them out in one horizontal row from `md` up with vertical centring and a column gap. It renders the `brand` slot followed by one `Button` per entry of `menus` (`{ id, label, content }`) with the `siteHeaderMenuTrigger` variant, and names itself with `navLabel` when given. Each trigger opens the `SiteHeaderMenu` of its entry, which shows the entry content and takes the entry label as its accessible name; a second click on the same trigger closes it, and `aria-expanded` follows the state on every trigger. `SiteSearch` receives the search props (`placeholder`, `initialQuery`, `submitLabel`, `clearLabel`, `action`, `onSubmit` and the required `guidanceItems`), and the header owns the open state of all panels, so the panels stay controlled from inside. Only one panel is open at a time: opening search closes an open menu and opening a menu closes search. Both panels are `display: none` when closed and absolutely positioned below the nav, so an open panel overlays the page and the header box keeps its height. An outside press, Escape, or a change of `routeKey` closes the open panel, and the trigger state follows it. The skip link comes first, keeps the underlined `Link` and stays visually hidden until it receives focus. Every string, destination and slot comes from the caller, so the same header can show Spanish or English, and the header ships no logo file, cart or search results. The mobile panel is gone: narrow viewports keep the same structure. The component does not accept `style`.

```tsx
import {
  Link,
  SiteHeader,
  SiteHeaderTextSubmenu,
} from "@isc2-chapter-spain/ui";

<SiteHeader
  brand={<Link href="/">ISC2 Chapter Spain</Link>}
  menus={[
    {
      id: "events",
      label: "Events",
      content: (
        <SiteHeaderTextSubmenu
          title="Events"
          links={[
            { label: "Upcoming", href: "/events" },
            { label: "Archive", href: "/events/archive" },
          ]}
        />
      ),
    },
  ]}
  skipLabel="Skip to content"
  skipHref="#content"
  navLabel="Main"
  showCart
  utilityCta={
    <Link href="/exams" variant="foreground" className="text-white-00">
      Register for exam
    </Link>
  }
  currency={{
    label: "Currency",
    value: "usd",
    options: [
      { value: "usd", label: "USD $" },
      { value: "eur", label: "EUR €" },
    ],
  }}
  cart={{
    count: 2,
    items: [
      {
        id: "cc",
        href: "/courses/cc",
        name: "CC training kit",
        price: "$ 249.00",
        image: { src: "/brand/cc-training-kit.svg", alt: "CC training kit" },
      },
    ],
    subtotal: "$ 249.00",
    taxes: "$ 0.00",
    total: "$ 249.00",
    onRemoveItem: () => {},
    checkout: { href: "/cart" },
  }}
  searchLabel="Open search"
  placeholder="Certifications"
  submitLabel="Search"
  clearLabel="Clear"
  guidanceItems={{
    tipsLabel: "Try The Following",
    tips: [
      "Check your spelling and try again.",
      "Search for simpler, shorter terms.",
      "Search for something less specific.",
    ],
    recommendedLabel: "ISC2 Recommends",
    recommended: [
      { label: "ISC2 Certification Training", href: "/training" },
      { label: "ISC2 Certifications", href: "/certifications" },
      {
        label: "ISC2 Events and Webinars",
        href: "/professional-development/events",
      },
    ],
    quickLabel: "Quick Access",
    quickLinks: [{ label: "My Courses", href: "/Dashboard/Courses-Exams" }],
  }}
/>;
```

- `SiteFooter` in `packages/ui/src/components/organisms/site-footer`. It is the chapter footer, laid out like the official ISC2 footer. The element is a contentinfo landmark. The band is dark because it swaps the foreground and background tokens, so no dark alias is involved and dark theme is deferred to post-0.1, so `.dark` stays empty. Three bands stack: the brand lockup, then the tagline beside the accordion groups, then the legal line with an optional sitemap and the social icon links. The footer name, each group name, each destination, each tagline, the legal line, and every asset URL come from the caller, so the same footer can show Spanish or English and ship no corporate link or Sitecore CDN asset of its own. Every slot except `label`, `groups`, and `legal` is optional, so a caller that passes only those three gets the groups and the legal line. Each group is its own navigation landmark and discloses with a native `details` that starts closed, so the reader opens a group from its `summary` to see its links; the summary keeps a focus ring in the background token, and its heading uses `text-brand-on-dark`, the PDF secondary accent Lime `#9AC23C`, which clears 4.5:1 on the band at 9.57:1 ([ADR 0007](docs/adr/0007-secondary-lime-for-footer-headings.md)). The links compose `Link` with the underline off, keeping the hover colour shift and the focus ring in the background token; the band paints on the inverted surface, so the footer links pass `text-background!`, `hover:text-background/80!` and `focus-visible:ring-background!` past the atom's light-surface tokens. The brand lockup and caller art compose `Image`, and both images carry `max-w-none!` so the atom's `max-w-full` leaves the fixed size alone. The logo and the caller art keep their `site-footer-*` slots, so the lanes that the tests and stories read stay unchanged. A footer menu is a stack of standalone destinations, not prose, so the underline would carry no information; hover and focus stay perceivable without it. A brand lockup renders only when `logoSrc` is set; `logoHref` wraps it in a link, and a missing `logoAlt` makes it decorative instead of unnamed. A social link is named by a visually hidden `label`, opens in a new tab with `rel="noopener noreferrer"`, and its icon is decorative. A link with `network: "linkedin"` draws the built-in LinkedIn glyph, an inline SVG filled with the current text colour on a transparent background, so the white mark shows on the dark band; a link with `iconSrc` keeps caller art, and `iconSrc` wins when a caller passes both. The rules between bands use the background token at reduced opacity. The bands stack and the groups fold into a single column below the medium breakpoint. The component does not accept `style`. It does not ship a cookie banner, a newsletter form, or a language switcher.

```tsx
import { SiteFooter } from "@isc2-chapter-spain/ui";

<SiteFooter
  label="Footer"
  logoSrc="/brand/lockup-on-dark.svg"
  logoAlt="ISC2 Chapter Spain"
  logoHref="/"
  tagline="A safe and secure cyber world"
  groups={[
    {
      label: "Chapter",
      links: [
        { label: "Home", href: "/" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      label: "Policies",
      links: [{ label: "Privacy", href: "/privacy" }],
    },
  ]}
  legal="ISC2 Chapter Spain"
  sitemap={{ label: "Sitemap", href: "/sitemap" }}
  socialLinks={[
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/94818701/",
      network: "linkedin",
    },
  ]}
/>;
```

- `HeroBanner` in `packages/ui/src/components/organisms/hero-banner`. It is the general page masthead: a title and an image, nothing else. It composes `Image`. The element is a region named by its title. The caller supplies `title`, `imageSrc`, and `imageAlt`; every string comes from the caller, and an empty `imageAlt` marks the image decorative. The title is the page `<h1>`, rendered with the display scale and `break-words` so long words cannot overflow. The page stacks the title above the image on mobile and places them bottom-aligned in a row from `md`, with a 4/3 mobile frame and a square desktop frame, both filled with `object-cover`. The image is eager with `fetchPriority="high"` and `decoding="async"` because a masthead image is usually the LCP element; it is never lazy. The surface is the muted token and the text is the foreground. The home-hero fields `description`, `actionLabel`, `onAction`, `secondaryLabel`, and `onSecondary` were removed; use `HomeBanner` for the homepage hero. The masthead does not own the outer block margin or max width, so the page keeps its spacing and wrapper contract. The component does not accept `style`.

```tsx
import { HeroBanner } from "@isc2-chapter-spain/ui";

<HeroBanner
  id="exam-hero"
  title="Register for Your Certification Exam"
  imageSrc="/certification-exam.jpg"
  imageAlt="Three happy guys looking at a monitor"
/>;
```

- `HomeBanner` in `packages/ui/src/components/organisms/home-banner`. It is the chapter homepage hero. The element is a region named by its title. It composes `Button`, `Image` and `Stack`. The media source and its alternative text, the optional eyebrow, the headline, the description, and each action come from the caller, so the same banner can show Spanish or English. The media column comes first: a square image on mobile, about a third of the row from `sm`, and a portrait 3:4 column from `md`, always filled with `object-cover`. The image loads lazily and decodes asynchronously; an empty `imageAlt` marks it decorative, and omitting `imageSrc` renders the text column alone. The eyebrow is a paragraph above the headline, not a heading, so the page keeps one `<h1>` named by `aria-labelledby`. The title clamps to two lines and the description to four; the full text stays in the document for screen readers. The surface is the muted token, and the text is the foreground, so the pair stays readable. An action with an `href` renders an anchor styled by `Button`; an action with only a callback renders `type="button"`, so it does not submit a surrounding form. The primary action uses the primary fill, a second action uses the outline button, and the gap between them is 24px. The actions wrap onto another line when the row runs out of room. The component does not accept `style`. It does not rotate slides.

```tsx
import { HomeBanner } from "@isc2-chapter-spain/ui";

<HomeBanner
  id="intro"
  eyebrow="ISC2 Chapter Spain"
  title="Meet the chapter"
  description="Training and community."
  imageSrc="/chapter-hero.jpg"
  imageAlt="Chapter members at an event"
  actionLabel="View events"
  actionHref="/events"
  secondaryLabel="Contact"
/>;
```

- `MissionSection` in `packages/ui/src/components/organisms/mission-section`. It is the chapter mission and its objectives. The element is a region named by its title. It composes `Button` and `Stack`. The title, the statement, each objective, and the action come from the caller, so the same section can show Spanish or English. The title is a section heading, so the homepage introduction can keep the page heading. The surface is the background token, and the text is the foreground, so the pair stays readable. Each objective is a list item with its own heading. The action, when the caller supplies a label, uses the primary fill and is `type="button"`, so the section does not submit a surrounding form. The component does not accept `style`. It does not send a form.

```tsx
import { MissionSection } from "@isc2-chapter-spain/ui";

<MissionSection
  id="purpose"
  title="Mission"
  description="Advance cybersecurity in Spain."
  objectives={[
    { title: "Training", text: "Courses and workshops." },
    { title: "Community", text: "Chapter meetings." },
  ]}
  actionLabel="Join"
/>;
```

- `InsightsSection` in `packages/ui/src/components/organisms/insights-section`. It is a titled section of insights persisted as a responsive card grid. The element is a region named by its title. It composes `Link` and `InsightCard`. The title, optional header action, and every card value come from the caller, so the same section can show Spanish or English and can serve both featured insights and events related insights. The title is a section heading, so the homepage introduction can keep the page heading. The surface is the background token, and the title is the foreground, so the pair stays readable. The header stacks the title and the action below the medium breakpoint and aligns them at the end on one row from medium up. The action is a link with a decorative chevron and a hover underline; it renders only when both its label and href are supplied. Items are a vertical stack on small screens and an equal three-column grid from medium up, so one, two, or three cards keep their column width. The component does not accept `style`. It does not load a feed.

```tsx
import { InsightsSection } from "@isc2-chapter-spain/ui";

<InsightsSection
  id="featured-insights"
  title="Featured Insights"
  ctaLabel="Read ISC2 Insights"
  ctaHref="/isc2insights"
  items={[
    {
      href: "#meeting",
      title: "Chapter meeting in Madrid",
      imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Event",
      imageAlt: "Chapter members at the Madrid meeting",
      date: "December 4, 2026",
      dateTime: "2026-12-04",
      category: "Event",
    },
  ]}
/>;
```

- `EventsSection` in `packages/ui/src/components/organisms/events-section`. It is the events category tab bar over a responsive grid of event cards. It composes `EventCategoryTabs` and `EventCard`; the bar owns the tab wiring and the card owns its markup. The category ids, labels, cards, and empty message come from the caller, so the same section can show Spanish or English. The first category is selected by default, or pass an existing `defaultCategory` id. Each category renders its cards in a one-column grid, two columns from `sm`, and three columns from `md`. A category with no items renders the caller-supplied `emptyMessage`, never a blank panel or an English fallback. The component does not accept `style`. It does not reflect the selected category in the URL fragment.

```tsx
import { EventsSection } from "@isc2-chapter-spain/ui";

<EventsSection
  categories={[
    { id: "in-person", label: "In-Person Events", items: [madridEvent] },
    { id: "virtual", label: "Virtual Events", items: [] },
  ]}
  emptyMessage="No hay eventos en esta categoría."
/>;
```

- `ContactForm` in `packages/ui/src/components/organisms/contact-form`. It is the chapter contact form. The element is a region named by its title. It composes `InputField`, `TextareaField`, `SelectField`, `CheckboxField`, `Button`, and `Stack`. The title, each label, the topic choices, and each validation message come from the caller, so the same form can show Spanish or English. The title is a section heading, so the homepage introduction can keep the page heading. The surface is the background token, and the title is the foreground. Name and email are text fields, the topic is a select, and the message is a textarea. Consent appears when the caller supplies its label. Submit is `type="submit"` and calls `onSubmit` with the current values. The form does not send the message. The component does not accept `style`.

```tsx
import { ContactForm } from "@isc2-chapter-spain/ui";

<ContactForm
  id="reach"
  title="Contact"
  nameLabel="Name"
  emailLabel="Email"
  topicLabel="Topic"
  topicPlaceholder="Choose a topic"
  topicOptions={[
    { value: "membership", label: "Membership" },
    { value: "event", label: "Event" },
  ]}
  messageLabel="Message"
  consentLabel="I agree the chapter may keep this message."
  submitLabel="Send"
/>;
```

- `CertificationInterestQuiz` in `packages/ui/src/components/organisms/certification-interest-quiz`. It is a certification interest quiz. The element is a region named by its title. It composes `QuizStep`, which composes `RadioField` and `Button`, and `Stack`. The title, each question, the progress text, and the result come from the caller, so the same quiz can show Spanish or English. The title is a section heading, so the homepage introduction can keep the page heading. One question is visible at a time. Continue stays off until that question has a choice. The last question uses the finish label. Choosing it calls `onComplete` with the answers in step order and moves focus to the result heading. The surface is the background token, and the text is the foreground. The component does not accept `style`. It does not ship certification copy of its own.

```tsx
import { CertificationInterestQuiz } from "@isc2-chapter-spain/ui";

<CertificationInterestQuiz
  id="interest"
  title="Your interest"
  actionLabel="Next"
  finishLabel="See the result"
  progressLabel={(current, total) => `Step ${current} of ${total}`}
  resultTitle="Ready"
  resultText="Thanks. This is a sample."
  steps={[
    {
      id: "experience",
      question: "How much experience do you have?",
      options: [
        { value: "lt-1", label: "Less than a year" },
        { value: "gt-1", label: "More than a year" },
      ],
    },
  ]}
/>;
```

- `EmailBrandedHeader` in `packages/ui/src/components/organisms/email-branded-header`. It is the newsletter masthead only. It is not the brand header of every outgoing message: transactional notifications, form receipts, account mail, and one-off announcements do not use it. The root is a presentation table with `width="100%"` and no `max-width`, margin, or corner radius, so the `#3f8e44` band reaches both edges of the `EmailNewsletterShell` column. The band cell carries no side padding; the logo cell carries the same one email spacing step (`4px`) inset on all four sides and centers the logo with `align="center"` and auto side margins on the block image, and the optional title is centered on the newsletter width between equal explicit `25%` side columns, with `align="center"` and `text-align: center`. The optional title is black `#000000`, so the pair clears 4.5:1 at 5.16:1. The type is `Arial, sans-serif`. The corner is `0`. The home `href`, the logo `src` and the logo `alt` are fixed inside the component: the logo points at `https://www.isc2chapter-spain.com`, renders the on-dark chapter lockup (`chapterSpainLockupOnDarkLogoSrc`) because the band is a dark surface, and carries the alt `ISC2 Chapter Spain`. The title is the only content parameter, and the caller supplies it because it carries the language, so the same masthead can show Spanish or English. The component has one presentation: the masthead inside the newsletter shell, which renders it in the header row itself; the `InNewsletterShell` story shows that single variant ([ADR 0016](docs/adr/0016-email-branded-header-fixed-brand.md)). The logo image is a slot; this package does not ship a logo file. The component does not accept `style` or `className`. It does not send mail. Legacy chapter newsletters used `#006852`; that green stays under [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94) and is not the EmailBrandedHeader fill.

```tsx
import { EmailBrandedHeader } from "@isc2-chapter-spain/ui";

<EmailBrandedHeader title="Boletín" />;
```

- `EmailBrandedFooter` in `packages/ui/src/components/organisms/email-branded-footer`. It is a table-safe newsletter footer. The root is a presentation table with one cell. The band fill is the email subset foreground `#0a0a0a`, and the legal line and links use background `#ffffff`, so the pair clears 4.5:1 at 19.8:1: the same dark pairing the web `SiteFooter` uses. The type is `Arial, sans-serif`. Padding is `24px` from the email spacing steps. The corner is `0`. The logo `src`, meaningful `alt` and home `href` are fixed inside the component: the logo points at `https://www.isc2chapter-spain.com` and renders the on-dark chapter lockup (`chapterSpainLockupOnDarkLogoSrc`) with the alt `ISC2 Chapter Spain`, the same brand and asset the masthead carries ([ADR 0016](docs/adr/0016-email-branded-header-fixed-brand.md)). The legal line is required and comes from the caller, because it carries the language. The unsubscribe and web version rows are optional: each pairs a destination with its link text, the two members arrive together or not at all, and an absent pair omits its row. Unsubscribe and web version are plain links; this component does not talk to an ESP and does not send mail. The component does not accept `style` or `className`. Legacy chapter newsletters used `#006852`; that green stays under [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94) and is not an EmailBrandedFooter color.

```tsx
import { EmailBrandedFooter } from "@isc2-chapter-spain/ui";

<EmailBrandedFooter
  unsubscribeHref="https://www.isc2chapter-spain.com/unsubscribe"
  unsubscribeLabel="Cancelar suscripción"
  webVersionHref="https://www.isc2chapter-spain.com/newsletter"
  webVersionLabel="Ver en el navegador"
  legal="ISC2 Chapter Spain. Madrid."
/>;
```

Templates:

- `MarketingPageShell` in `packages/ui/src/components/templates/marketing-page-shell`. It frames a marketing page. The root is a column that fills the screen, and the surface is the background token. Header and footer render only when the caller passes them. Those slots are plain wrappers, so `SiteHeader` stays the banner and `SiteFooter` stays the contentinfo landmark. The shell always renders `main`. `mainId` lets a skip link target that landmark. It composes no lower-tier component: the root, the header wrapper, the `<main>` landmark and the footer wrapper are layout containers. `Stack` always renders a `div` with a positive gap and has no `as` prop, so it can express neither the landmark nor the gap-free column. The component does not accept `style`. It does not ship chapter copy. Templates have no automated tests by design. Accessibility is checked when a page fills the slots.

```tsx
import { MarketingPageShell } from "@isc2-chapter-spain/ui";

<MarketingPageShell id="page" mainId="content" />;
```

- `DocsCatalogShell` in `packages/ui/src/components/templates/docs-catalog-shell`. It frames the `/ds` catalog. The root is a column that fills the screen, and the surface is the background token. Below the header, the sidebar and the main region sit side by side from the `md` breakpoint up and stack below it. The sidebar is `md:w-64`. Header and sidebar render only when the caller passes them, and those slots are plain wrappers, so the catalog chrome can bring its own landmark. The shell always renders `main`. `mainId` lets a skip link target that landmark. It composes no lower-tier component: the root, the header wrapper, the responsive body row, the sidebar column and the `<main>` landmark are layout containers, and the body and the sidebar switch direction at `md`, which `Stack` cannot express. The component does not accept `style`. It does not ship catalog copy. Templates have no automated tests by design. Accessibility is checked when a page fills the slots.

```tsx
import { DocsCatalogShell } from "@isc2-chapter-spain/ui";

<DocsCatalogShell id="catalog" mainId="content" />;
```

- `EmailNewsletterShell` in `packages/ui/src/components/templates/email-newsletter-shell`. It frames a newsletter. The root is a presentation table, and a centered inner table holds the rows. The inner table is `max-w-xl` and full width below that cap. The shell owns the outer frame: the header row renders `EmailBrandedHeader` and the footer row renders `EmailBrandedFooter`, so a newsletter cannot render the frame without the masthead and the footer ([ADR 0016](docs/adr/0016-email-branded-header-fixed-brand.md)). The shell forwards the masthead `title` and the footer `legal`, `unsubscribeHref`, `unsubscribeLabel`, `webVersionHref` and `webVersionLabel`; the footer pairs stay optional and coupled, and `legal` is required. The caller supplies only the body. The shell always renders the body cell. `mainId` lets a skip link target that cell. The surface is the background token, and the type is the sans stack, so Arial remains when a mail client has no Open Sans. It composes only the two email brand organisms: its presentation tables are the email exception recorded in [ADR 0010](docs/adr/0010-email-components-keep-tables-inline-styles-and-raw-images.md). The component does not accept `style` and does not use a shadow. It does not send the newsletter and it does not ship newsletter copy. Templates have no automated tests by design. Accessibility is checked when a page fills the slots.

```tsx
import { EmailNewsletterShell } from "@isc2-chapter-spain/ui";

<EmailNewsletterShell
  id="newsletter"
  mainId="content"
  title="Boletín"
  legal="ISC2 Chapter Spain. Madrid."
/>;
```

- `LegalPageShell` in `packages/ui/src/components/templates/legal-page-shell`. It frames a legal page and composes `MarketingPageShell`, `Prose` and `Link`. `MarketingPageShell` carries the root column and the header and footer slots, `Prose` holds the caller copy, and the table of contents renders one `Link` per section inside a plain `nav`, `ul` and `li` list; the heading block, the body row and the sidebar column are layout containers. `title` is required; `sections`, `updatedLabel`, `updatedDate`, `tocLabel`, `header`, `footer` and the children copy come from the caller. Templates have no automated tests by design.

```tsx
import { LegalPageShell } from "@isc2-chapter-spain/ui";

<LegalPageShell id="legal" title="Aviso legal" tocLabel="Contenido">
  <p>Texto legal.</p>
</LegalPageShell>;
```

- `InsightsIndexShell` in `packages/ui/src/components/templates/insights-index-shell`. It frames the insights index and composes `MarketingPageShell` and `InsightCard`, one card per item in a grid wrapper. The heading block and the empty-state paragraph are layout containers and plain text. `title`, `items` and `emptyLabel` are required; `intro`, `header`, `footer`, `id` and `className` are optional. Templates have no automated tests by design.

```tsx
import { InsightsIndexShell } from "@isc2-chapter-spain/ui";

<InsightsIndexShell
  id="insights"
  title="Insights"
  items={items}
  emptyLabel="Sin artículos"
/>;
```

- `InsightsArticleShell` in `packages/ui/src/components/templates/insights-article-shell`. It frames one insights article and composes `MarketingPageShell`, `Prose`, `Link` and `Image`. `MarketingPageShell` carries the root column, `Prose` holds the article body, the navigation renders one `Link` per entry inside a plain `nav`, `ul` and `li` list, and the optional cover renders through `Image` with `inline`, so the figure keeps the inline baseline the raw image had. The heading block, the meta row and the cover figure are layout containers. The source test pins the `Image` cover and refuses a raw `img`.

```tsx
import { InsightsArticleShell } from "@isc2-chapter-spain/ui";

<InsightsArticleShell id="article" title="Título">
  <p>Texto del artículo.</p>
</InsightsArticleShell>;
```

- `LinkedInPostSingleImage` in `packages/ui/src/components/organisms/linkedin-post-single-image`. It renders one LinkedIn image post on its own square canvas, so the organism imports no template. The canvas is a square, `max-w-xl`, on the background token, set in the sans stack, and the full-bleed image fills its media slot. The provisional safe inset stays spacing step `6` on every side until [#98](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/98); this organism does not invent official LinkedIn margins. Inside the inset, a background panel holds the chapter logo link, the headline, and an optional supporting line. The logo `src`, meaningful `alt`, home `href`, image, title, and description come from the caller, so the same post can show Spanish or English. Title and body use the foreground token on the background token. The component does not accept `style`. It does not publish to LinkedIn and it has no OAuth. Platform cropping remains a residual risk for export.

```tsx
import { LinkedInPostSingleImage } from "@isc2-chapter-spain/ui";

<LinkedInPostSingleImage
  homeHref="https://www.isc2chapter-spain.com"
  imageSrc="https://www.isc2chapter-spain.com/meetup.png"
  imageAlt="Chapter meetup in Madrid"
  logoSrc="https://www.isc2chapter-spain.com/logo.png"
  logoAlt="ISC2 Chapter Spain"
  title="Próximo encuentro"
  description="Únete al siguiente evento del capítulo en Madrid."
/>;
```

- `LinkedInPostCarouselSlide` in `packages/ui/src/components/organisms/linkedin-post-carousel-slide`. It renders one LinkedIn carousel slide on its own square canvas, so the organism imports no template. The canvas is a square, `max-w-xl`, on the background token, set in the sans stack, and the full-bleed image fills its media slot. The provisional safe inset stays spacing step `6` on every side until [#98](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/98); this organism does not invent official LinkedIn margins. Inside the inset, a background panel holds the slide label, the chapter logo link, the headline, and an optional supporting line. The slide label, logo, image, title, and description come from the caller, so the same slide can show Spanish or English. Title and body use the foreground token on the background token. The component does not accept `style`. It does not publish to LinkedIn, it has no OAuth, and it is not a platform upload. Platform cropping remains a residual risk for export.

```tsx
import { LinkedInPostCarouselSlide } from "@isc2-chapter-spain/ui";

<LinkedInPostCarouselSlide
  homeHref="https://www.isc2chapter-spain.com"
  imageSrc="https://www.isc2chapter-spain.com/slide.png"
  imageAlt="Chapter meetup slide"
  logoSrc="https://www.isc2chapter-spain.com/logo.png"
  logoAlt="ISC2 Chapter Spain"
  slideLabel="1 / 3"
  title="Próximo encuentro"
  description="Únete al siguiente evento del capítulo en Madrid."
/>;
```

- `LinkedInPostShell` was retired by [#449](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/449): the square canvas moved into `LinkedInPostSingleImage` and `LinkedInPostCarouselSlide`, so an organism no longer imports a template. The public export `LinkedInPostShell` and its `linkedInPostShellVariants` helper are removed. The `data-slot="linked-in-post-shell"`, `data-slot="linked-in-post-shell-media"` and `data-slot="linked-in-post-shell-safe"` slots stay, so the rendered post markup is unchanged. The inset stays spacing step `6` on every side, provisional until [#98](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/98), and is not an official LinkedIn margin.

- `PdfContentSection` in `packages/ui/src/components/organisms/pdf-content-section`. It renders one interior PDF page on its own page frame, so the organism imports no template. The frame is `max-w-xl`, full width below that cap, on the background token in the sans stack, and `format` selects the A4 proportion (`210/297`) or the US Letter proportion (`17/22`). An optional running header label fills the header. The body holds the heading, an optional body slot, and an optional bullet list. An optional page label fills the footer. Copy comes from the caller, so the same page can show Spanish or English. Text uses the foreground token on the background token in the sans stack. The component does not accept `style`. It does not call a print vendor. Print margins come from the caller's print CSS; the fixtures use 16mm.

```tsx
import { PdfContentSection } from "@isc2-chapter-spain/ui";

<PdfContentSection
  headerLabel="ISC2 Chapter Spain"
  heading="Misión"
  body={<p>El capítulo reúne a profesionales de la ciberseguridad.</p>}
  bullets={["Formación", "Comunidad"]}
  pageLabel="2"
/>;
```

- `PdfCover` in `packages/ui/src/components/organisms/pdf-cover`. It renders one PDF cover on its own page frame, so the organism imports no template. The frame is `max-w-xl`, full width below that cap, on the background token in the sans stack, and `format` selects the A4 proportion (`210/297`) or the US Letter proportion (`17/22`). Header and footer render only when the caller passes them. The brand mark sits in the header as a logo home link composed with `Link` and `Image`; the logo loads eagerly so a print run never waits on a lazy image. The body holds the title and subtitle. An optional date fills the footer. Logo, title, subtitle, and date come from the caller, so the same cover can show Spanish or English. Title and body use the foreground token on the background token in the sans stack. The component does not accept `style`. It does not call a print vendor. Print margins come from the caller's print CSS; the fixtures use 16mm.

```tsx
import { PdfCover } from "@isc2-chapter-spain/ui";

<PdfCover
  homeHref="https://www.isc2chapter-spain.com"
  logoSrc="https://www.isc2chapter-spain.com/logo.png"
  logoAlt="ISC2 Chapter Spain"
  title="Informe anual"
  subtitle="Capítulo de España"
  date="2026"
/>;
```

- `PdfDocumentShell` was retired by [#450](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/450): the page frame moved into `PdfCover` and `PdfContentSection`, so an organism no longer imports a template. The public export `PdfDocumentShell` and its `pdfDocumentShellVariants` helper are removed, and `PdfDocumentFormat` now comes from `pdf-content-section`. The `data-slot="pdf-document-shell"`, `data-slot="pdf-document-shell-body"`, and the optional `data-slot="pdf-document-shell-header"` and `data-slot="pdf-document-shell-footer"` regions stay, so the rendered PDF page is unchanged. The frame keeps `max-w-xl`, the background token, the sans stack, and no shadow, and `format` still selects the A4 (`210/297`) or US Letter (`17/22`) proportion, A4 by default.

Particles:

- `Stack` in `packages/ui/src/components/particles/stack`. It lays direct children out in a column or a row. `direction` is `column` (default) or `row`. `gap` is a spacing-scale step (`1`, `2`, `3`, `4`, `5`, `6`, `8`, `10`, `12`, `16`, `20`, `24`), default `4`. The class is `gap-N`, N times `--spacing`. Nested stacks keep their own gap. It does not set margins on children.

```tsx
import { Stack } from "@isc2-chapter-spain/ui";

<Stack direction="row" gap={4}>
  <span>One</span>
  <span>Two</span>
</Stack>;
```

- `Spacer` in `packages/ui/src/components/particles/spacer`. It reserves empty space on one axis or both. `axis` is `vertical` (default), `horizontal`, or `both`. `size` is a spacing-scale step (`1`, `2`, `3`, `4`, `5`, `6`, `8`, `10`, `12`, `16`, `20`, `24`), default `4`. A vertical spacer uses `h-N` and `w-0`. A horizontal spacer uses `w-N` and `h-0`. Both axes use `w-N` and `h-N`. The element is `aria-hidden` by default.

```tsx
import { Spacer } from "@isc2-chapter-spain/ui";

<Spacer axis="horizontal" size={8} />;
```

- `VisuallyHidden` in `packages/ui/src/components/particles/visually-hidden`. It clips its children with the `sr-only` utility. The text stays in the DOM and the element is not `aria-hidden`, so assistive tech can still read it.

```tsx
import { VisuallyHidden } from "@isc2-chapter-spain/ui";

<p>
  Save
  <VisuallyHidden> the draft</VisuallyHidden>
</p>;
```

- `Skeleton` in `packages/ui/src/components/particles/skeleton`. It shows a muted loading placeholder. `size` is `text` (default), `title`, `avatar`, `thumbnail`, or `card`. Those footprints use the spacing scale (`h-4`, `w-24`, `h-8`, `h-12`, `h-24`, `w-full`). `rounded` is `md` by default. The fill is `var(--muted)`. The element is `aria-hidden` by default.

```tsx
import { Skeleton } from "@isc2-chapter-spain/ui";

<Skeleton size="avatar" rounded="full" />;
```

This folder is still a stub:

- `packages/ui/src/components/pages`
