# ADR 0010 — Email components keep tables, inline styles and raw images

## Status

Accepted. Binds the seven email components under `packages/ui/src/components`:
`atoms/email-button`, `molecules/email-news-list`, `molecules/email-post-card`,
`molecules/email-share-row`, `organisms/email-branded-header`, `organisms/email-branded-footer` and
`templates/email-newsletter-shell`.

## Context

Every web component composes the design-system atoms. The email family does not: it writes `<table>`,
`<tbody>`, `<tr>`, `<td>`, inline `style` objects and raw `<img>` and `<a>` elements by hand. That
looks like the composition debt issues #451 to #456 removed from the web components, and nothing in
the repository said why the email family is different.

The reason is the delivery target. Outlook (Word rendering engine), Gmail and Apple Mail do not
support the markup the atoms emit. `Button` and `Link` render a `<button>` or an `<a>` with Tailwind
class names and CSS custom properties; `Image` renders an `<img>` with `class` utilities. Those
clients strip `<style>` blocks, drop custom properties, ignore `flexbox` and `grid`, and need layout
done with presentational tables and attributes such as `bgcolor`, `cellPadding` and `width`.
`box-shadow`, `var(` and `calc(` are already banned in the email subset for the same reason, and
`node scripts/email.mjs check` enforces the token subset the inline styles read from.

So the exception is a platform constraint, not an oversight. What was missing is the record: which
elements may stay raw, in which file, and why any remaining hand-rolled anchor was not moved to
`EmailButton`.

## Decision

1. **The email family never imports a web atom.** `Button`, `Link`, `Image` and the rest of the web
   atoms stay out of every email component. `EmailButton` is the only atom the family composes, and
   it is itself an email component implemented with a presentation table.
2. **Allowed raw elements, per file.** The table is exhaustive: no email component may render a raw
   element that is not listed here, and adding one means amending this ADR in the same change. Line
   numbers are the ones at acceptance time; the allowed element names per file are the contract, the
   lines are the reading aid.

| File                                                        | Allowed raw elements                     | Lines                                                                  |
| ----------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------- |
| `atoms/email-button/EmailButton.tsx`                        | `table`, `tbody`, `tr`, `td`, `a`        | 23, 31, 32, 33, 34                                                     |
| `molecules/email-news-list/EmailNewsList.tsx`               | `table`, `tbody`, `tr`, `td`, `a`        | 15, 24, 26, 27, 31, 32, 33, 39, 40, 41, 42, 43                         |
| `molecules/email-post-card/EmailPostCard.tsx`               | `table`, `tbody`, `tr`, `td`, `a`, `img` | 26, 35, 36, 37, 41, 48, 49, 50, 51, 52, 60, 61, 63, 64, 66, 67         |
| `molecules/email-share-row/EmailShareRow.tsx`               | `table`, `tbody`, `tr`, `td`             | 14, 22, 24, 25, 33, 35                                                 |
| `organisms/email-branded-header/EmailBrandedHeader.tsx`     | `table`, `tbody`, `tr`, `td`, `a`, `img` | 27, 36, 37, 38, 42, 49, 50, 51, 52, 53, 62, 63, 64, 67                 |
| `organisms/email-branded-footer/EmailBrandedFooter.tsx`     | `table`, `tbody`, `tr`, `td`, `a`, `img` | 28, 37, 38, 39, 43, 50, 51, 52, 53, 57, 66, 67, 70, 71, 72, 80, 81, 82 |
| `templates/email-newsletter-shell/EmailNewsletterShell.tsx` | `table`, `tbody`, `tr`, `td`             | 19, 28, 29, 30, 31, 38, 40, 41, 44, 45, 50, 51                         |

3. **Inline `style` objects are the only styling channel.** Colours, fonts, spacing and radius come
   from the email token subset through the `xxxStyle()` helpers in each `types.ts`. No class name, no
   CSS custom property and no web atom utility enters an email component.
4. **Composition still applies where the atom output matches.** `EmailPostCard.tsx:68` and
   `EmailShareRow.tsx:39` render their call to action through `EmailButton`, because a filled primary
   button is exactly what `EmailButton` produces.
5. **The `EmailNewsList` anchor is a listed exception.** `molecules/email-news-list/EmailNewsList.tsx:43`
   stays a raw `<a>` with `emailNewsListLinkStyle()`. `EmailButton` cannot replace it: the atom is a
   filled primary button (a presentation table with a `bgcolor` cell, `display: inline-block`
   padding, `fontWeight: 700`, `primaryForeground` text and no underline), while the news list is a
   bulleted row of inline text links (`fontWeight: 400`, `foreground` colour, `textDecoration:
   underline`, no padding, no background, sitting beside the `•` cell in the same row). Composing the
   atom would turn every bullet into a filled button, break the two-column row layout, and change the
   rendered email, which the change excludes.
6. **The web components are unaffected.** This record describes the email family only; the web atoms
   and organisms keep composing `Link`, `Image` and `Button` as before.

## Consequences

- A reviewer can tell a real composition gap from a platform constraint without re-deriving the email
  client rules, and a new raw element in an email component is now a documented exception or a defect.
- `EmailNewsList` keeps one hand-written anchor with the reason recorded. If a later issue introduces
  an inline text link atom for email, that anchor moves and this ADR loses the exception.
- `scripts/email.mjs check` stays the mechanical guard for the token subset and the fixture shape;
  this ADR is the human guard for the element list.

## Rejected alternatives

**Move the whole email family onto the web atoms.** The output would lose its table layout and its
inline styles, and the target clients would render broken or unstyled mail. The fixtures under
`emails/fixtures/` would stop matching what a client shows.

**Compose `EmailButton` for the news list anchor.** `EmailButton` is a filled button; the news list
is an inline underlined text link. Matching the current output inside the atom would mean adding a
plain-text variant, which is a new component, not this issue.

**Document the exception only in the README.** Prose in a component table gets skimmed; an ADR states
the constraint, enumerates the permitted raw elements and is the place a reviewer checks when a new
element appears.
