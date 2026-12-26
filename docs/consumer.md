# Consume `@isc2-chapter-spain/ui` on the chapter site

This guide is for engineers on [isc2chapter-spain.com](https://www.isc2chapter-spain.com). It covers installing the private package, importing theme CSS, and composing shipped components. It does not rewrite the chapter site, send newsletters, or publish to LinkedIn.

## Quick path

1. Add a private dependency on `@isc2-chapter-spain/ui` (see Install).
2. Import `styles.css` and `theme.css` once in the app stylesheet.
3. Import components only from `@isc2-chapter-spain/ui`.
4. Pass Spanish or English copy from the chapter site — the package does not choose the language.
5. Open the design-system catalog at `/ds` for demos (forms, LinkedIn posts, PDF sample).

## Install

The package is **org-private** on **GitHub Packages** (npm-compatible). It is not published to the public npmjs.org registry. Merges to `main` that introduce a new `packages/ui` SemVer publish that version when the matching `CHANGELOG.md` section is present (see [README Versioning](../README.md#versioning) and [ADR 0001](adr/0001-release-publish-on-main.md)). Requires Node.js `>=22.23.4`, the floor this package and Astro 7 declare. The `.nvmrc` pin `24` in the design-system repository is a different thing: it is the toolchain dev and CI run there, not the floor. If your Node is below the floor, or does not match your own pin, run `nvm install && nvm use`.

### GitHub Packages (supported install)

In the chapter site project:

```bash
pnpm add @isc2-chapter-spain/ui
```

Point the package manager at GitHub Packages for the `@isc2-chapter-spain` scope. Use an org or machine token with `read:packages` (and repo read if the package visibility requires it). Put the token in the environment or a local user `.npmrc`, not in the application repo.

Example **local** `.npmrc` shape (no secrets in git):

```ini
@isc2-chapter-spain:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set `NODE_AUTH_TOKEN` in CI secrets or your shell. Do not paste a personal access token into docs, commits, or the chapter site source tree.

Pin a published version once it appears on the registry, for example:

```bash
pnpm add @isc2-chapter-spain/ui@0.1.0
```

### Workspace / git fallback

For local monorepo work, keep using `workspace:*`. If you need a pre-publish tree, install from the private GitHub repository with a credential that can read `ISC2-Chapter-Spain/astro-design-system` — never commit that credential. Prefer the versioned GitHub Packages install for chapter-site CI once a `0.y.z` build is published.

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

Consumers may use `semantic.*` and `extension.*` utilities from the theme. Brand sign-off is still open; `primitive.color.brand.500` is provisional PDF green `#3f8e44`. Dark theme is deferred to post-0.1; `.dark` is empty.

## Example: chapter header

Pass every label from the site. Spanish is the chapter default; English is a second fixture the site owns.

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
      id: "eventos",
      label: "Eventos",
      content: (
        <SiteHeaderTextSubmenu
          title="Eventos"
          links={[
            { label: "Próximos", href: "/eventos" },
            { label: "Archivo", href: "/eventos/archivo" },
          ]}
        />
      ),
    },
  ]}
  skipLabel="Saltar al contenido"
  skipHref="#content"
  navLabel="Principal"
  showCart
  utilityCta={
    <Link href="/examenes" variant="foreground" className="text-white-00">
      Inscríbete al examen
    </Link>
  }
  currency={{
    label: "Moneda",
    value: currency,
    options: [
      { value: "usd", label: "USD $" },
      { value: "eur", label: "EUR €" },
    ],
    onChange: setCurrency,
  }}
  cart={{
    count: 2,
    items: [
      {
        id: "cc",
        href: "/cursos/cc",
        name: "Kit de formación CC",
        price: "$ 249.00",
        image: { src: "/brand/kit-cc.svg", alt: "Kit de formación CC" },
      },
    ],
    subtotal: "$ 249.00",
    taxes: "$ 0.00",
    total: "$ 249.00",
    onRemoveItem: () => {},
    checkout: { href: "/carrito" },
  }}
  searchLabel="Abrir búsqueda"
  placeholder="Capítulo"
  submitLabel="Buscar"
  clearLabel="Limpiar"
  guidanceItems={{
    tipsLabel: "Prueba lo siguiente",
    tips: [
      "Revisa la ortografía e inténtalo de nuevo.",
      "Busca términos más simples y cortos.",
      "Busca algo menos específico.",
    ],
    recommendedLabel: "ISC2 recomienda",
    recommended: [
      { label: "Formación en certificaciones ISC2", href: "/formacion" },
      { label: "Certificaciones ISC2", href: "/certificaciones" },
      { label: "Eventos y webinars de ISC2", href: "/eventos" },
    ],
    quickLabel: "Acceso rápido",
    quickLinks: [{ label: "Mis cursos", href: "/cursos" }],
  }}
/>;
```

The header is a sticky band at the viewport top with `z-index` 1001, the page
background and a bottom border, so the page reserves no top offset for it. Composition
is by slots. Inside the header, a relative wrapper holds the dark `SiteHeaderUtilityBar`,
the nav, the search panel and one menu panel per menu entry, in that order. The bar
floats at the top edge of the header and paints over the nav instead of pushing it
down: the header injects its search icon `Button` named by `searchLabel` and forwards
`currency`, `cart`, `utilityCta` and `showCart` to the bar, which owns the cart group:
the optional currency `Select` (named by `currency.label`, default `Currency`, with
`value`, `options` and `onChange`) followed by the `SiteHeaderMiniCart` it composes from
the `cart` mini cart props. `showCart` false drops the currency select and the mini cart
together. The bar surface is dark, so a CTA node that sets its own text color passes
`className="text-white-00"`. The nav keeps `p-8` and stacks the brand slot and the menu
triggers in a column below `md`, then lays them out in one horizontal row from `md` up
with vertical centring and a column gap. It renders the `brand` slot followed by one
`Button` with the `siteHeaderMenuTrigger` variant per entry of `menus`
(`{ id, label, content }`), and names itself with `navLabel` when given.

Each trigger opens the `SiteHeaderMenu` of its entry, which shows the entry content
and takes the entry label as the accessible name of the panel; a second click on the
same trigger closes it, and `aria-expanded` follows the state on every trigger. The
header owns the open state of every panel: `SiteSearch` receives the search props and
the required `guidanceItems`, and only one panel is open at a time, so opening search
closes an open menu and opening a menu closes search. Both panels are `display: none`
when closed and absolutely positioned below the nav, so an open panel overlays the
page and the header box keeps its height. An outside press, Escape, or a change of
`routeKey` closes the open panel. The skip link comes first and stays visually hidden
until it receives focus. Menu blocks are the molecules the caller puts inside
`content`: `SiteHeaderMenuInfo`, `SiteHeaderTextSubmenu`, `SiteHeaderIconSubmenu` and
`SiteHeaderImageCta`, each naming its block with an `h2` title. There is no mobile
panel, so narrow viewports keep the same structure, and `NavDropdown` stays available
for a flat menu of links outside the header. The header ships no logo file, cart or
search results.

English is the same component with English strings supplied by the chapter site. The package does not store locale tables for product UI.

## Available today

Only what is shipped. Do not document unshipped work as ready.

| Area                 | What you can use                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout particles     | `Stack`, `Spacer`, `VisuallyHidden`, `Skeleton`                                                                                                                                                                                                                                                                                                                                                                |
| Atoms                | `Button`, `EmailButton`, `Link`, `Badge`, `Separator`, `Input`, `Label`, `Image`, `Card`, `DropdownMenu`, `NavigationMenu`, `RadioGroup`, `Sheet`, `Tabs`, `Textarea`, `Select`, `Checkbox`                                                                                                                                                                                                                    |
| Molecules            | `ButtonGroup`, `CheckboxField`, `ContentCard`, `EmailNewsList`, `EmailPostCard`, `EmailShareRow`, `EventCard`, `EventCategoryTabs`, `InputField`, `InsightCard`, `NavDropdown`, `PromoBar`, `Prose`, `QuizStep`, `RadioField`, `SearchGuidance`, `SearchField`, `SelectField`, `SiteHeaderIconSubmenu`, `SiteHeaderImageCta`, `SiteHeaderMenuInfo`, `SiteHeaderTextSubmenu`, `SiteSearchForm`, `TextareaField` |
| Organisms            | `SiteHeader`, `SiteHeaderMenu`, `SiteHeaderMiniCart`, `SiteSearch`, `SiteFooter`, `EventsSection`, `HeroBanner`, `HomeBanner`, `MissionSection`, `InsightsSection`, `ContactForm`, `CertificationHeader`, `CertificationInterestQuiz`, `EmailBrandedHeader`, `EmailBrandedFooter`, `LinkedInPostSingleImage`, `LinkedInPostCarouselSlide`, `PdfCover`, `PdfContentSection`                                     |
| Templates            | `MarketingPageShell`, `DocsCatalogShell`, `EmailNewsletterShell`, `LegalPageShell`, `InsightsIndexShell`, `InsightsArticleShell`                                                                                                                                                                                                                                                                               |
| Demo pages (catalog) | `HomeDemo`, `DocsCatalogIndex`, `NewsletterWebPreview`, `ContactPageDemo`, `CertificationQuizDemo`, `LinkedInPostGallery`, `PdfSampleDocument`, `PrivacyPolicyDemo`, `InsightsIndexDemo`, `InsightsArticleDemo`                                                                                                                                                                                                |

### Button

`Button` is the action atom: `variant` is `default`, `destructive`, `outline`, `secondary`, `ghost` or `link`, `size` is `default`, `sm`, `lg` or `icon`, and `asChild` renders the child element with its own role. On hover a button keeps its colour and changes shape: the corner radius becomes a pill, with `border-radius` in the transition list and `motion-reduce:transition-none` so the radius snaps when reduced motion is requested. No variant changes colour on hover; `link` keeps its hover underline. The `link` variant paints the `link` token, a darker green than `primary` so 14px link text clears AA on light surfaces. The focus ring uses the `ring` token and never adopts the hover radius, and destructive text stays white. A caller `data-slot` wins over the atom's `data-slot="button"`.

```tsx
import { Button } from "@isc2-chapter-spain/ui";

<Button variant="outline" size="sm">
  Ver programa
</Button>;
```

### Image

`Image` renders a plain image as one `<img>` with no wrapper. `src` and `alt` are required; an empty `alt` marks a decorative image. `loading` defaults to `lazy` and `decoding` to `async`, and both can be overridden. `className` is forwarded untouched beside the two base classes. The element carries `data-slot="image"` and no default `width`, `height`, or aspect ratio.

```tsx
import { Image } from "@isc2-chapter-spain/ui";

<Image src="https://placehold.org/640x360" alt="Chapter meeting" />;
<Image
  src="https://placehold.org/1280x480"
  alt="Hero"
  loading="eager"
  decoding="sync"
/>;
```

### Link

`Link` is an anchor that navigates to a URL. `variant` picks the colour: `default` (primary), `muted`, or `foreground`. The underline is on by default, so the link is not identified by color alone. `underline={false}` drops the underline and adds no hover underline; the class string then carries neither `underline` nor `no-underline`. The focus ring, `rounded-sm` and `underline-offset-4` stay in both modes. A `target="_blank"` without `rel` receives `noopener noreferrer`, and `asChild` renders the child element instead.

The opt-out has a condition: a no-underline link must stay identifiable without color alone, through its card or row layout, a shaped surface, or an icon. Use it for whole-card, navigation and footer links, never for links inside running prose.

```tsx
import { Link } from "@isc2-chapter-spain/ui";

<Link href="/ds">Catalog</Link>
<Link href="/events" variant="muted" underline={false}>Events</Link>
```

### CertificationHeader

`CertificationHeader` is the certification band: one `<section>` whose background is the certification's own color and whose foreground is paired by contrast. The band is labelled by its `<h2>`, because the page keeps the `<h1>`. `certification`, `title`, `actionLabel`, and `actionHref` are required; `description` is optional.

```tsx
import { CertificationHeader } from "@isc2-chapter-spain/ui";

<CertificationHeader
  certification="cissp"
  title="Certified Information Systems Security Professional (CISSP)"
  description="El estándar de referencia para profesionales con experiencia."
  actionLabel="Explorar la certificación"
  actionHref="/certificaciones/cissp"
/>;
```

`certification` takes one of the nine ids `cc`, `sscp`, `cissp`, `ccsp`, `cgrc`, `csslp`, `issap`, `issep`, and `issmp`, and nothing else: there is no color prop and `className` is layout only. The nine colors live in the `certification.color` token group, emit the `bg-certification-*` utilities, and are never aliased from `semantic.*` or `extension.*`. The foreground pairing is exported as `certificationForeground`: black on CC, SSCP, CSSLP, ISSAP and ISSEP, white on CISSP, CCSP, CGRC and ISSMP (ADR 0005). The band is not a badge, a logo, or a page template.

### HeroBanner

`HeroBanner` is the general page masthead: one `<h1>` title and one image, stacked on mobile and bottom-aligned in a row from `md`. The container is a `<section>` labelled by the heading. `title`, `imageSrc`, and `imageAlt` are required; pass `imageAlt=""` only when the image is decorative.

```tsx
import { HeroBanner } from "@isc2-chapter-spain/ui";

<HeroBanner
  title="Register for Your Certification Exam"
  imageSrc="/certification-exam.jpg"
  imageAlt="Three happy guys looking at a monitor"
/>;
```

The image fills its frame with `object-cover` in a 4/3 mobile frame and a square desktop frame. It renders through `Image` with `fetchPriority="high"`, `loading="eager"` and `decoding="async"` because a masthead image is usually the LCP element; the atom defaults to lazy, so the banner states eager explicitly. The home-hero fields `description`, `actionLabel`, `onAction`, `secondaryLabel`, and `onSecondary` are not part of this masthead; use `HomeBanner` for the homepage hero. The masthead does not own outer block margins or max width, so the page keeps its spacing and wrapper contract. Constrain its width with the page wrapper, not with the masthead itself.

### HomeBanner

`HomeBanner` is the chapter homepage hero: a media column, an optional eyebrow, the page `<h1>`, a description, and two actions. Every string and the image source come from the caller.

```tsx
import { HomeBanner } from "@isc2-chapter-spain/ui";

<HomeBanner
  eyebrow="ISC2 Chapter Spain"
  title="Capítulo de España"
  description="Formación y comunidad."
  imageSrc="/chapter-hero.jpg"
  imageAlt="Miembros del capítulo en un evento"
  actionLabel="Ver eventos"
  actionHref="/eventos"
  secondaryLabel="Contacto"
  onSecondary={() => openContact()}
/>;
```

`imageSrc` and `imageAlt` fill the media column. `imageAlt` is required; pass `imageAlt=""` only when the image is decorative. Omitting `imageSrc` hides the media column and keeps the text column alone. `eyebrow` renders as a paragraph above the headline, never as a heading, and the banner keeps a single `<h1>` named by `aria-labelledby`.

Each action accepts an `href` or a callback. With `href`, the action renders an anchor styled by `Button`; without it, the action renders a `button` of `type="button"` and calls `onAction` or `onSecondary`. The title clamps to two lines and the description clamps to four so long copy cannot overflow; the full text stays in the DOM for screen readers. A fixed-height wrapper around the banner will clip its content, so prefer the banner's own height.

### SiteFooter social links

`SiteFooter` takes `socialLinks`, a list of `SiteFooterSocialLink`. Each entry needs `label` and `href`, and its icon is either the built-in glyph or caller art. The footer links compose `Link` with the underline off and the two images compose `Image`, so the logo and any caller art keep `data-slot="site-footer-logo"` or `data-slot="site-footer-social-icon"`; the band paints on the inverted surface, so the links carry `text-background!`, `hover:text-background/80!` and `focus-visible:ring-background!` past the atom's light-surface tokens, and both images carry `max-w-none!` so the atom's `max-w-full` leaves the fixed size alone:

```tsx
import { SiteFooter } from "@isc2-chapter-spain/ui";

<SiteFooter
  label="Footer"
  groups={groups}
  legal="ISC2 Chapter Spain"
  socialLinks={[
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/94818701/",
      network: "linkedin",
    },
    { label: "Partner", href: "/partner", iconSrc: "/partner.svg" },
  ]}
/>;
```

`network` draws the built-in LinkedIn glyph, an inline SVG filled with the current text colour on a transparent background. `iconSrc` stays supported for caller art, and it wins over the built-in glyph when both are passed. The label renders visually hidden, the anchor opens with `target="_blank"` and `rel="noopener noreferrer"`, and the icon is `aria-hidden`.

### InsightCard

`InsightCard` shows one insight as a whole-card link: an image, a date, and a title. The card is a single anchor, so it has one focusable target. The anchor is the `Link` atom without underline, painted `text-inherit`, and the thumbnail is the `Image` atom; the row and the colour carry the important marker so the card keeps its `flex` layout and the surrounding text colour where the link base prefers `inline` and `text-primary`. The date is a `<time>` element; the caller supplies both the formatted date the reader sees and the ISO value in `dateTime`. The optional `category` follows the date, and `separator` draws the top rule for stacked cards on small screens. The image slot expects `imageSrc` and `imageAlt`; an empty `imageAlt` marks the image as decorative.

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

### EventCard

`EventCard` shows one event as a whole-card link: a raised white panel, a centred square image, a top-left badge, a clamped title, and labelled detail rows. The whole card is one anchor, so it has one focusable target and the badge and rows are not interactive. The anchor is the `Link` atom without underline and the cover image is the `Image` atom; the card layout, radius and text colour carry the important marker so the card keeps its raised panel where the link base prefers `inline`, `rounded-sm` and `text-primary`, and the image pins `max-w-none` so the 272 box is not capped by the image base's `max-w-full`. The cover image lives in a 272 by 272 box, loads lazily, and keeps `imageAlt` required; pass an empty string only when the image is decorative. The badge composes `Badge` and defaults to `brand-dark`, the dark brand step whose white text clears AA on white at about 8.04:1; a long badge label wraps inside the card. Detail rows render as a `dl` with `dt` keys and `dd` values, never `label`. `headingLevel` chooses the title heading tag from the caller outline; omit it when an ancestor already names the section. `external` adds `target="_blank"` and `rel="noopener noreferrer"`; internal links carry neither. Long titles and values wrap without breaking the card. Every string and the image source come from the caller.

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

### EventCategoryTabs

`EventCategoryTabs` is the horizontal category bar over one panel per category. It composes the `Tabs` atom, keeps every trigger enabled, and marks the selected one with `aria-selected` plus a primary border. The first category is selected by default, or pass an existing `defaultCategory` id. Each tab references a real panel and each panel references its tab; the tablist is a plain `div`, not a `nav` landmark. The labels, items, and panel content come from the caller, and `renderPanel` owns what each panel shows. The reference `cta` class maps to the house small semibold trigger text, `rounded-tag` maps to `rounded-full`, and `!border-isc2-green` maps to the semantic primary border token.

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

### EventsSection

`EventsSection` is the events category tab bar over a grid of event cards. It composes `EventCategoryTabs` and `EventCard`, so the tab behavior lives in the bar and the card markup lives in the card; it adds only the section surface, the grid, and the empty-category message. The labels, category ids, cards, and empty message come from the caller, so the same section can show Spanish or English. The first category is selected by default, or pass an existing `defaultCategory` id. Each category renders its cards in a one-column grid, two columns from `sm`, and three columns from `md`. A category with no items renders the caller-supplied `emptyMessage` instead of a blank panel; the component never supplies English fallback copy. Inactive categories stay hidden from the accessibility tree, and each trigger and panel reference each other. The component does not accept `style` and does not reflect the selected category in the URL fragment.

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

### PromoBar

`PromoBar` is one full-width promotional card: a container holding the scrim, background image, heading, description and white CTA pill, in that order. Mobile is a square card with the text on the bottom; from `sm` it is a centred row whose height follows the content. Hover changes shadow and scale over 500ms, and reduced-motion disables both. The heading text is the only link in the card: the anchor from the `Link` atom without underline wraps the title and stretches an overlay over the whole card, so the accessible name is the visible title, a click anywhere in the card follows the link, and the description stays a paragraph outside the anchor. The CTA pill stays presentational: a `span` marked `aria-hidden` and `pointer-events-none`, so the overlay below it takes the click. Focus rings the whole card through the `has-[:focus-visible]` ring classes on the container, which match while the title anchor inside it has keyboard focus, and the anchor keeps its own focus ring. The trade-off, recorded in ADR 0011, is that the overlay swallows pointer text selection of the description. The background image is the `Image` atom, and the CTA pill takes its classes from `buttonVariants` with variant `outline` and size `lg`, exposed as `promoBarCtaVariants`. The card's layout, radius and transition carry the important marker, the container keeps `id`, `className` and `data-slot="promo-bar"`, and the anchor publishes `data-slot="promo-bar-link"`. The pill keeps its full radius, card surface, base-size text, auto height and 6/2 spacing where the Button base differs. Pass `imageAlt=""` only when the image is decorative. Every string and the image source come from the caller, so the same card can show Spanish or English. The component uses the muted surface, renders the card only — the page owns the surrounding grid and gutter — and does not accept `style`. The former notice-strip props (`label`, `message`, `linkLabel`, `actionLabel`, `onAction`) were removed.

The card uses white text over a bottom-up foreground scrim; the lightest stop keeps white text at 5.25:1 over a pure white photo, above 4.5:1 for the description and 3:1 for the large heading. The white CTA pill uses dark foreground text. Page demos use `https://placehold.org/1440x290` and the component never bakes a default image; the `PromoBar` stories are the one documented exception, because they pass the committed chapter photo `packages/ui/src/assets/promo/cyber-leadership-linkedin-call-out.jpg` through a bundler asset import, with no remote or Sitecore URL and no ISC2 corporate asset.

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

### Prose

`Prose` is the long-form typography container for article and policy bodies. It sets the reading measure with `max-w-prose` and does not centre itself: the shell that places it owns the centring. It renders the caller's markup unchanged — no injected heading, no text of its own, no date or number formatting — and styles `h2`, `h3`, `h4`, `p`, `ul`, `ol`, `li`, `a`, `strong`, `em`, `blockquote`, `hr`, `code`, `pre`, `img`, `figure`, `figcaption` and `table` through descendant rules, so a page body picks up the house look without hand-rolled classes. The first and last child carry no outer margin, a wide table or long code block scrolls itself instead of widening the page, and a link inside prose uses the same colour, underline and focus ring as the `Link` atom. The props are `children`, optional `id`, `className`, and `as` (a wrapper element, `div` by default).

```tsx
import { Prose } from "@isc2-chapter-spain/ui";

<Prose as="article" id="privacy">
  <h2>Política de privacidad</h2>
  <p>
    El capítulo trata tus datos según la <a href="/aviso-legal">normativa</a>.
  </p>
</Prose>;
```

### Email components

The email components (`EmailButton`, `EmailNewsList`, `EmailPostCard`, `EmailShareRow`, `EmailBrandedHeader`, `EmailBrandedFooter`, `EmailNewsletterShell`) are email-only. They keep tables, inline styles and raw `<img>` elements instead of the `Image`, `Link` and `Button` atoms, because the target mail clients do not support the markup those atoms emit; only `EmailButton` is composed. [ADR 0010](docs/adr/0010-email-components-keep-tables-inline-styles-and-raw-images.md) states the exception and lists the allowed raw elements per file.

### EmailBrandedHeader

`EmailBrandedHeader` is the newsletter masthead only. Do not use it as the brand header of every outgoing message: transactional notifications, form receipts, account mail, and one-off announcements do not use it. It is a table-safe presentation table with `width="100%"` and no `max-width`, margin, or corner radius, so the green email-subset band reaches both edges of the `EmailNewsletterShell` column. The band cell carries no side padding; the logo cell carries the same one email spacing step inset on all four sides and centers the logo with `align="center"` and auto side margins on the block image, and the optional title is centered on the newsletter width between equal `25%` side columns. The home `href`, the logo `src` and the logo `alt` are fixed inside the component: the logo points at `https://www.isc2chapter-spain.com` and renders the on-dark chapter lockup with the alt `ISC2 Chapter Spain`. Only `title` is a content parameter, and it is optional; the caller supplies it because it carries the language. The component accepts neither `style` nor `className` and does not send mail.

### Catalog demos on `/ds`

The design-system Astro app hosts demos under base `/ds` so the same build can sit on the chapter site later:

| Demo                   | Path                                              |
| ---------------------- | ------------------------------------------------- |
| Catalog index          | `/ds`, `/ds/en`                                   |
| Home                   | `/ds/home`, `/ds/home/en`                         |
| Newsletter web preview | `/ds/newsletter`, `/ds/newsletter/en`             |
| Contact form           | `/ds/contact`, `/ds/contact/en`                   |
| Certification quiz     | `/ds/quiz`, `/ds/quiz/en`                         |
| LinkedIn post gallery  | `/ds/linkedin`, `/ds/linkedin/en`                 |
| PDF sample             | `/ds/pdf`, `/ds/pdf/en`                           |
| Privacy policy         | `/ds/privacy`, `/ds/privacy/en`                   |
| News listing           | `/ds/insights`, `/ds/insights/en`                 |
| News article           | `/ds/insights-article`, `/ds/insights-article/en` |

Link the catalog from the chapter site when you want a living preview. Local develop: `pnpm develop` → [http://localhost:4321/ds](http://localhost:4321/ds).

## Language responsibility

| Owner                    | Responsibility                                                                                |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| Chapter site             | Chooses `es` or `en` (or both routes), supplies every user-visible string                     |
| `@isc2-chapter-spain/ui` | Renders slots and props; ships Spanish-default fixtures only inside `/ds` demos and Storybook |

## Out of scope here

- Newsletter send / SMTP runbooks
- LinkedIn API publish or OAuth
- Print-shop / binary PDF vendor setup; print-CSS (browser print to PDF) is the chosen engine ([#99](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/99))
- Rewriting isc2chapter-spain.com page structure

## Checklist

- [ ] Dependency resolves without committing a registry token
- [ ] `styles.css` and `theme.css` import once
- [ ] Components import from `@isc2-chapter-spain/ui` only
- [ ] Site passes es/en copy; no reliance on demo fixture strings in production
- [ ] `/ds` demos linked or bookmarked for forms, LinkedIn, and PDF samples

## Next step

SemVer `0.y.z` preprod publish on merge: [README Versioning](../README.md#versioning), [CHANGELOG.md](../CHANGELOG.md), `pnpm release:check`, and [ADR 0001](adr/0001-release-publish-on-main.md). Public exports contract: [README Package](../README.md#package) and `pnpm exports:check`.
