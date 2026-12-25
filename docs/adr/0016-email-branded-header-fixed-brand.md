# ADR 0016 — The email brand components fix the chapter brand and keep the caller's language

## Status

Accepted.

## Context

`EmailBrandedHeader` (issue #494) is the masthead of the chapter newsletter. Until this decision the
organism took `homeHref`, `logoSrc` and `logoAlt` as required props, so every caller repeated the same
three brand values: the chapter site URL, the on-dark chapter lockup, and the alt `ISC2 Chapter Spain`.
Nothing forced those values to match the brand, and an email could ship with a different URL, a
light-surface lockup on the dark `#3f8e44` band, or a mistyped alt.

The masthead carries exactly one piece of content that changes per language: the optional title. The
brand mark, its destination and its accessible name are the same for Spanish and English newsletters.

Issue #496 brings `EmailBrandedFooter` under the same rule. The footer is the other half of every
newsletter: it carried the same three required brand props, plus `unsubscribeHref`, `unsubscribeLabel`,
`webVersionHref`, `webVersionLabel` and an optional `legal`. A newsletter may ship without an unsubscribe
form, without a browser view link, or without both; its legal line is never optional.

## Decision

1. **The component owns the brand values.** `EmailBrandedHeader` imports
   `chapterSpainLockupOnDarkLogoSrc` and `chapterSpainLogoAlt` from `../../../assets/brand/logo-src`,
   renders the on-dark lockup as the logo `src` and `chapterSpainLogoAlt` as its `alt`, and links the
   logo to `emailBrandedHeaderHomeHref`, the exported constant
   `https://www.isc2chapter-spain.com` in the component `types.ts`.
2. **The public props are `id` and `title`.** `homeHref`, `logoSrc` and `logoAlt` leave
   `EmailBrandedHeaderProps`. `id` stays because it is the identity hook the caller puts on the root
   table, and `title` stays because it carries the newsletter language.
3. **Stories, tests and docs follow the new surface.** The stories drop the three args and their
   controls, the unit suite asserts the fixed href, logo source and alt and that the removed props are
   absent from the props type, and the README and the consumer docs describe the fixed brand.
4. **The email-only constraints of ADR 0010 stay in force.** The masthead keeps its presentation
   tables, inline styles and raw `<a>`/`<img>` elements, takes neither `style` nor `className`, and
   reads the shared brand asset module that already inlines the SVG as a data URI, so no raster logo
   file is added to the package.

5. **The footer owns the same brand values.** `EmailBrandedFooter` imports
   `chapterSpainLockupLogoSrc` and `chapterSpainLogoAlt` from `../../../assets/brand/logo-src` and links
   the logo to `emailBrandedFooterHomeHref`, the exported constant `https://www.isc2chapter-spain.com` in
   its own `types.ts`. The footer cell is `#f5f5f5`, so it renders the light-surface lockup, not the
   on-dark one the masthead uses.
6. **The footer's link pairs are optional and coupled, and `legal` is required.** `unsubscribeHref` with
   `unsubscribeLabel` and `webVersionHref` with `webVersionLabel` are typed as two unions of a complete
   pair or neither member (`?: never`), so passing one member alone is a type error; each row renders
   only when its pair is present. `legal: string` is required and its row always renders, between the
   logo and the link rows.

## Consequences

- A newsletter masthead can no longer point at another host, show the light-surface lockup, or ship a
  missing alt: those values leave the caller's reach.
- Both newsletter brand components, `EmailBrandedHeader` and `EmailBrandedFooter`, own the chapter URL,
  the lockup and the alt. `PdfCover` and the LinkedIn post organisms still take the same three props and
  keep their own contracts until a later issue decides them.
- A newsletter can now ship with the masthead and a legal-only footer, or with one link row; the footer
  stops forcing an ESP unsubscribe link or a browser view link that the sender does not have.
- The logo is shipped by the brand asset module as a data URI inside the built component, so an email
  client that blocks data URIs shows the alt text and the link.
