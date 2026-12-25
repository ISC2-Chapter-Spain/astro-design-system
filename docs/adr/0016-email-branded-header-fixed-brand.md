# ADR 0016 — The email branded header fixes the chapter brand and takes only the title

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

## Consequences

- A newsletter masthead can no longer point at another host, show the light-surface lockup, or ship a
  missing alt: those values leave the caller's reach.
- `EmailBrandedFooter`, `PdfCover` and the LinkedIn post organisms still take the same three props;
  this decision covers only `EmailBrandedHeader`, so those surfaces keep their own contracts until a
  later issue decides them.
- The logo is shipped by the brand asset module as a data URI inside the built component, so an email
  client that blocks data URIs shows the alt text and the link.
