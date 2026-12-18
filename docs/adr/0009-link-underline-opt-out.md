# ADR 0009 — Link underline opt-out and the non-colour cue condition

## Status

Accepted. Amends the always-underline rule stated in `packages/ui/src/components/atoms/link/types.ts`.
`0008` stays reserved for the navigation panel container decision.

## Context

`Link` shipped with one rule in its type: "The underline is always on, so the cue is not color alone."
`linkVariants` appended `underline` unconditionally, and `variant` only selected the color
(`default`, `muted`, `foreground`).

Fourteen call sites therefore render a bare `<a>` instead of the atom: `PromoBar`, `EventCard`,
`InsightCard`, `SearchGuidance`, `SiteHeaderMenu`, `NavDropdown`, `InsightsSection`,
`CertificationHeader`, `SiteFooter`, and four `SiteHeader` files. They do it because an underlined
card title, footer destination or navigation entry reads as a mistake: the underline belongs to
links inside running prose, not to a whole card or a stacked menu. The rule protected the wrong
case and the cost was fourteen hand-rolled anchors that lose the focus ring, the `data-slot`, the
`target="_blank"` `rel` handling and the colour tokens.

The accessibility argument for the rule still stands: color alone must never be the only cue that
text is a link. The fix is to state the condition instead of forcing one treatment, not to drop it.

## Decision

1. **Flag, not variant union.** `LinkProps` gains `underline?: boolean`, default `true`, and
   `linkVariants` accepts the same key. Colour and underline stay independent axes, so the variant
   union does not multiply and `default`/`muted`/`foreground` mean what they meant. A flag fits
   where the underline is an orthogonal property; a variant pair such as `default-no-underline`
   would double every colour name and read as a fourth colour.
2. **The class list omits the utility instead of negating it.** With `underline={false}` the class
   string carries neither `underline` nor `no-underline`. Emitting `no-underline` would leave two
   conflicting utilities in the class attribute and force any caller to win an ordering fight.
3. **Nothing else moves.** `rounded-sm`, `underline-offset-4`, `transition-colors`, the focus ring
   (`focus-visible:outline-none`, `focus-visible:ring-2`, `focus-visible:ring-ring`), the `asChild`
   Slot path, the anchor element and the `target="_blank"` `rel` handling are identical in both
   modes. The opt-out adds no hover underline either.
4. **Non-colour cue condition.** A no-underline link must remain identifiable without color through
   its card or row layout, a shaped surface, or an icon. The option exists for whole-card,
   navigation and footer links, never for links inside running prose. The condition is written in
   the type doc comment, the component comment and the consumer documentation, so a caller meets it
   before reaching for the flag.
5. **No migration in this change.** The fourteen raw anchors stay as they are until their own
   composition issues adopt the option, and `README.md` keeps the `SiteFooter` justification until
   that issue lands.

## Consequences

- The atom can now serve cards, rows, navigation menus and footers, which removes the reason those
  call sites bypassed it.
- A caller can produce an underlined-off link with no other cue. That is a documentation and review
  concern, not something the type can forbid without removing the feature; the condition in the doc
  comment is the guard.
- `linkVariants({})` and every existing call keep the previous output, so no shipped component
  changes behavior.

## Rejected alternatives

**Keep the rule and leave the raw anchors.** The rule is violated today by fourteen components;
keeping it keeps the duplication, the missing focus ring and the re-implemented `rel` handling.

**Add `no-underline` to the base list with a negation.** Two utilities would fight over the same
property and the winner would depend on stylesheet order rather than on the caller.

**Add underline variants to the union.** Every colour would need a second name, the union would
grow from three to six members, and callers would still pass two independent decisions in one prop.
