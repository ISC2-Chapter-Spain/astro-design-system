# ADR 0011 — PromoBar names its link with the visible title through a stretched overlay

## Status

Accepted. Binds `PromoBar` in `packages/ui/src/components/molecules/promo-bar`.

## Context

`PromoBar` rendered the whole card as one anchor named through
`aria-labelledby` pointing at the card heading. The accessible name was the
heading only, while the visible text of the card is the heading, the description
and the CTA pill.

A browser axe run over the `molecules-promo-bar--default` story reported
`label-content-name-mismatch` (WCAG 2.5.3 Label in Name, level AA) at 375px and
at 1280px. axe counts the `aria-hidden` CTA text as visible text, so the
visible string of the card is not contained in the accessible name. The jsdom
accessibility suite cannot see the rule because it needs layout, so `pnpm test`
stayed green while the card failed in a real browser.

Removing `aria-labelledby` alone does not fix the rule: with the CTA still
`aria-hidden` inside the same anchor, the content-derived name would drop the
pill text and keep failing. Making the CTA readable instead would name one link
with the heading, the description and the pill, several sentences long.

## Decision

1. The card root is a plain `div`. It keeps `data-slot="promo-bar"`, the caller
   `id`, the caller `className` and every published layout, radius, hover,
   transition and reduced-motion class.
2. The only anchor wraps the title text inside the
   `<h2 data-slot="promo-bar-title">`. It takes `href`, drops
   `aria-labelledby`, publishes `data-slot="promo-bar-link"` and keeps the
   visual title: `text-inherit!` overrides the `Link` atom text color and
   `underline={false}` drops the underline.
3. The anchor stretches over the whole card with
   `after:absolute after:inset-0 after:content-['']`. The scrim, image, text
   block and CTA pill keep their own stacking, so the overlay sits above the
   scrim and the description and takes a click anywhere in the card.
4. The CTA pill stays a presentational `span` with `aria-hidden="true"` and
   gains `pointer-events-none`, so a click over the pill reaches the overlay
   below it.
5. The root adds the `has-[:focus-visible]` ring classes (`ring-2`, `ring-ring`,
   `ring-offset-2`), so keyboard focus rings the whole card while the anchor
   inside it matches `:focus-visible`. The anchor keeps its own
   `focus-visible` ring classes. The `group-focus-visible` variant does not work
   here: the built selector is `.group:focus-visible .group-focus-visible\:ring-2`,
   which needs the container itself to take focus, and the container is not
   focusable.
6. The card text, the image, the scrim gradient, the spacing, the radius and
   the CTA look do not change.

## Consequences

The accessible name of the link is the visible title, and `label-content-name-mismatch`
no longer applies: the visible title is the whole visible text of the link,
because the description and the pill sit outside the anchor. A pointer click
anywhere in the card, including the description and the CTA area, follows the
link.

Two costs are accepted. The stretched overlay covers the description, so a
pointer user cannot select that text; the description is still exposed to
assistive technology as a paragraph. The public `data-slot="promo-bar"` moves
from the anchor to the container and the anchor publishes
`data-slot="promo-bar-link"`, so a consumer style or test that targeted
`[data-slot="promo-bar"]` as an anchor now targets the container and the caller
`id` lands on the container.

The browser probe stays manual evidence. `pnpm test` cannot detect this rule,
so the recorded axe run over the built Storybook is the proof, and
`PromoBar.test.tsx` pins the markup that produces it.

## Rejected alternatives

**Keep one anchor and drop `aria-hidden` on the CTA pill.** The accessible name
becomes the heading plus the description plus the pill label. The rule passes
because the name contains the visible text, but one link is announced as
several sentences and the decorative pill label becomes part of its name.

**Keep `aria-labelledby` and mark the description `aria-hidden`.** The name
matches the visible text, at the price of hiding the promotional copy from
assistive technology. The copy carries the offer, so it is not decorative.

**Keep the whole card as an anchor with an `aria-label` repeating the heading.**
An explicit label equal to the heading leaves the description and the pill out
of the name and the rule still fails; a label carrying every visible string
duplicates the content already in the page.

**Add a separate empty anchor as the overlay.** An empty link needs a name of
its own through `aria-label` or `aria-labelledby`, which leaves a second
focusable element or a name that does not match the anchor text. Wrapping the
title keeps one link, one name and one tab stop.
