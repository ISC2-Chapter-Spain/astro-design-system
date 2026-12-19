# Grouped menu panel container outside the header

## Status

Accepted.

## Context

The grouped mega panel of `SiteHeader` opened inside the header card. The panel is
absolutely positioned, so the header card's box kept its height, but the panel
remained a descendant of the `header` element. `header.scrollHeight` grew from 100 to
258 pixels on the docs home page and to 330 pixels in the Storybook `MegaMenu` story
while the panel was open. The header thus carried the menu as its own scrolling
content, and every rule written against the header subtree, such as its box, its
overflow and its stacking, also governed the panel.

[#427](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/427) had moved
the panel to the header card as the nearest positioned ancestor. Issue #443 supersedes
that anchor.

## Decision

The open grouped panel renders in its own container
(`data-slot="site-header-menu-container"`), a `fixed` element appended to
`document.body` by `SiteHeader` and removed when the header unmounts. `NavDropdown`
accepts an optional `panelContainer` element and portals the grouped panel into it
with `createPortal`. Without `panelContainer` the panel stays below the trigger, so
the flat and standalone grouped uses are unchanged.

The container owns the placement, so the panel drops its own offsets and fills the
container. `SiteHeader` positions the container from the header card's box: four
pixels below the card's bottom edge and inset sixteen pixels, the card's own inset,
on both sides. It places the container at mount, when a panel opens, and on scroll
and resize through listeners and a `ResizeObserver` on the header. The panel keeps
`<section>` semantics, the trigger as its accessible name, its `data-slot` and
`data-variant` attributes, Tab order, Escape back to the trigger, outside-press
close, and the single-open-panel rule. A press inside the portaled panel counts as
inside the disclosure, so interacting with a link does not close the menu.

## Alternatives rejected

- **Sibling container rendered by the consumer.** Consumers do not own the header
  card box, and the page demos and stories would each need their own placement code.
- **Keeping the panel in the header and clipping or fixing its overflow.** The panel
  would still be header content, so `scrollHeight` would still grow, and clipping
  would cut the panel itself.
- **A native popover (`popover` attribute) on the panel.** It changes light-dismiss
  and focus behavior and is not what the accessible disclosure already guarantees.

## Consequences

- The header box and its `scrollHeight` stay unchanged while a menu is open.
- The container shows from `md` up, where the header's navigation row lives, so a
  narrow viewport never shows a panel whose trigger is hidden.
- `SiteHeader` creates one container per mounted header, and it is empty while every
  menu is closed.
- The panel no longer inherits CSS custom properties or text styles from the header
  subtree. The panel and its links use utility classes and tokens, so they do not
  depend on inherited values; the `z-50` container stays above the `z-30` header card
  and the `z-10` mobile panel.
