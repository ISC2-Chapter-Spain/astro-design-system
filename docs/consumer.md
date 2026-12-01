# Consume `@isc2-chapter-spain/ui` on the chapter site

This guide is for engineers on [isc2chapter-spain.com](https://www.isc2chapter-spain.com). It covers installing the private package, importing theme CSS, and composing shipped components. It does not rewrite the chapter site, send newsletters, or publish to LinkedIn.

## Quick path

1. Add a private dependency on `@isc2-chapter-spain/ui` (see Install).
2. Import `styles.css` and `theme.css` once in the app stylesheet.
3. Import components only from `@isc2-chapter-spain/ui`.
4. Pass Spanish or English copy from the chapter site — the package does not choose the language.
5. Open the design-system catalog at `/ds` for demos (forms, LinkedIn posts, PDF sample).

## Install

The package is **private**. It is not published to the public npm registry. Prefer a private registry (GitHub Packages) once a `0.y.z` preprod version is actually published. The repo ships a SemVer dry-run (`pnpm release:check`) for `0.1.0` with `release_maturity: preprod` — that plan does not publish. Until a package is published, install from this private GitHub repository with a credential that can read the repo — never commit the credential.

### Private registry (preferred when a version is published)

In the chapter site project:

```bash
pnpm add @isc2-chapter-spain/ui
```

Point the package manager at GitHub Packages for the `@isc2-chapter-spain` scope. Use an org or machine token with `read:packages` (and repo read if the package is tied to this repository). Put the token in the environment or a local user `.npmrc`, not in the application repo.

Example **local** `.npmrc` shape (no secrets in git):

```ini
@isc2-chapter-spain:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set `NODE_AUTH_TOKEN` in CI secrets or your shell. Do not paste a personal access token into docs, commits, or the chapter site source tree.

Requires Node.js `>=22.23.4`.

### Until a published version exists

Keep the chapter site on a private GitHub dependency that can read `ISC2-Chapter-Spain/astro-design-system`, or develop against this monorepo’s `workspace:*` link. Versioned GitHub Packages install is the contract once a human publishes a `0.y.z` build after the dry-run plan in [CHANGELOG.md](../CHANGELOG.md) / `pnpm release:check`.

## Theme and CSS

Import both public CSS entrypoints once, before app styles that use design-system utilities:

```css
@import "@isc2-chapter-spain/ui/styles.css";
@import "@isc2-chapter-spain/ui/theme.css";
```

| Entrypoint                          | Purpose                         |
| ----------------------------------- | ------------------------------- |
| `@isc2-chapter-spain/ui`            | Components and TypeScript types |
| `@isc2-chapter-spain/ui/styles.css` | Tailwind / shadcn-ready base    |
| `@isc2-chapter-spain/ui/theme.css`  | Generated semantic token theme  |

Do **not** deep-import `src/components/...` or `tokens/primitive`. Primitive token JSON is not a public API.

Consumers may use `semantic.*` and `extension.*` utilities from the theme. Brand sign-off is still open; `primitive.color.brand.500` is provisional PDF green `#3f8e44`. `.dark` is a stub.

## Example: chapter header

Pass every label from the site. Spanish is the chapter default; English is a second fixture the site owns.

```tsx
import { SiteHeader } from "@isc2-chapter-spain/ui";

<SiteHeader
  homeHref="/"
  wordmark="ISC2 Chapter Spain"
  skipLabel="Saltar al contenido"
  skipHref="#content"
  navLabel="Principal"
  items={[
    { label: "Eventos", href: "/eventos" },
    { label: "Contacto", href: "/contacto" },
  ]}
  searchLabel="Buscar"
  searchSubmitLabel="Buscar"
  searchPlaceholder="Capítulo"
  menuLabel="Menú"
  menuTitle="Navegación"
/>;
```

English is the same component with English strings supplied by the chapter site. The package does not store locale tables for product UI.

## Available today

Only what is shipped. Do not document unshipped work as ready.

| Area                 | What you can use                                                                                                                                                                                                                                                       |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout particles     | `Stack`, `Spacer`, `Divider`, `VisuallyHidden`, `Skeleton`                                                                                                                                                                                                             |
| Atoms                | `Button`, `EmailButton`, `Link`, `Badge`, `Separator`, `Input`, `Label`, `Card`, `DropdownMenu`, `NavigationMenu`, `RadioGroup`, `Sheet`, `Tabs`, `Textarea`, `Select`, `Checkbox`                                                                                     |
| Molecules            | `ButtonGroup`, `CheckboxField`, `ContentCard`, `EmailNewsList`, `EmailPostCard`, `EmailShareRow`, `InputField`, `NavDropdown`, `PromoBar`, `QuizStep`, `RadioField`, `SearchField`, `SelectField`, `TextareaField`                                                     |
| Organisms            | `SiteHeader`, `SiteFooter`, `HeroBanner`, `MissionSection`, `InsightsOrEventsSection`, `ContactForm`, `CertificationInterestQuiz`, `EmailBrandedHeader`, `EmailBrandedFooter`, `LinkedInPostSingleImage`, `LinkedInPostCarouselSlide`, `PdfCover`, `PdfContentSection` |
| Templates            | `MarketingPageShell`, `DocsCatalogShell`, `EmailNewsletterShell`, `LinkedInPostShell`, `PdfDocumentShell`                                                                                                                                                              |
| Demo pages (catalog) | `HomeDemo`, `DocsCatalogIndex`, `NewsletterWebPreview`, `ContactPageDemo`, `CertificationQuizDemo`, `LinkedInPostGallery`, `PdfSampleDocument`                                                                                                                         |

### Catalog demos on `/ds`

The design-system Astro app hosts demos under base `/ds` so the same build can sit on the chapter site later:

| Demo                   | Path                                  |
| ---------------------- | ------------------------------------- |
| Catalog index          | `/ds`, `/ds/en`                       |
| Home                   | `/ds/home`, `/ds/home/en`             |
| Newsletter web preview | `/ds/newsletter`, `/ds/newsletter/en` |
| Contact form           | `/ds/contact`, `/ds/contact/en`       |
| Certification quiz     | `/ds/quiz`, `/ds/quiz/en`             |
| LinkedIn post gallery  | `/ds/linkedin`, `/ds/linkedin/en`     |
| PDF sample             | `/ds/pdf`, `/ds/pdf/en`               |

Link the catalog from the chapter site when you want a living preview. Local develop: `pnpm develop` → [http://localhost:4321/ds](http://localhost:4321/ds).

## Language responsibility

| Owner                    | Responsibility                                                                                |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| Chapter site             | Chooses `es` or `en` (or both routes), supplies every user-visible string                     |
| `@isc2-chapter-spain/ui` | Renders slots and props; ships Spanish-default fixtures only inside `/ds` demos and Storybook |

## Out of scope here

- Newsletter send / SMTP runbooks
- LinkedIn API publish or OAuth
- Print-shop / binary PDF vendor setup ([#99](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/99))
- Rewriting isc2chapter-spain.com page structure

## Checklist

- [ ] Dependency resolves without committing a registry token
- [ ] `styles.css` and `theme.css` import once
- [ ] Components import from `@isc2-chapter-spain/ui` only
- [ ] Site passes es/en copy; no reliance on demo fixture strings in production
- [ ] `/ds` demos linked or bookmarked for forms, LinkedIn, and PDF samples

## Next step

SemVer `0.y.z` preprod policy and dry-run: [README Versioning](../README.md#versioning), [CHANGELOG.md](../CHANGELOG.md), and `pnpm release:check`. Public exports contract: [README Package](../README.md#package) and `pnpm exports:check`.
