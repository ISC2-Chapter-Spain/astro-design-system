# Grouped menu panel renders inside the header

## Status

Accepted. Supersedes the outside-container ADR that PR #472 merged. Superseded by
[ADR 0014](0014-site-header-rebuild-and-overlay-panels.md): the rebuilt `SiteHeader`
(#484) positions both panels below the nav and lets them overlay the page.

## Context

The grouped mega panel of `SiteHeader` was first positioned against the header card
(#427), then moved out of the `header` element into a `fixed` body container owned by
`SiteHeader` (#443, merged in PR #472 as `f33c6f5`). The outside container kept the
header box and its `scrollHeight` unchanged while a menu was open, but it placed the
menu outside the header subtree, detached from the card it belongs to.

The human rejected that direction on the merged result: the open grouped menu must
render **inside** the header, the way the search panel does. Opening the search
renders its form and guidance inside the card body below the brand row, in the card's
flow, so the card grows to show them and shrinks back when they close.

## Decision

The open grouped panel renders inside the header card. `SiteHeader` keeps one
`data-slot="site-header-menu-slot"` element in the card body
(`data-slot="site-header-search-body"`) after the search block, and passes it to
`NavDropdown` as `panelContainer`. `NavDropdown` still portals the grouped panel into
that element, so the panel keeps its own state, keyboard model and single-open rule
without duplicating them in the header.

Because the panel is replaced from the slot, it stays a descendant of the `header`
element: `header.contains(panel)` is true and no element outside the header carries
the menu. The panel drops its absolute offsets when it fills a container and renders
in the card's flow, so the card grows to hold the panel and returns to its closed
height when the panel closes, the utility strip, brand row and desktop navigation
staying rendered with the same DOM identity, exactly like the search open state. The
slot shows from `md` up with the card's existing spacing utilities (`mt-4`), where the
navigation row lives, so a narrow viewport never shows a panel whose trigger is
hidden.

`NavDropdown` outside the header keeps its trigger-anchored panel, flat and grouped,
because no `panelContainer` is given.

## Alternatives rejected

- **Body container outside the header (the reverted #443 design).** It hid the menu
  from the header subtree and detached it from the card; the human rejected it.
- **Absolutely positioned panel inside the card.** The header would keep its height
  and carry the panel as its own scrolling content, which is the problem #427 and
  #443 worked on; the accepted design lets the card grow in flow instead.
- **Rendering the panel markup from `SiteHeader` itself.** It would duplicate the
  disclosure state and keyboard model that `NavDropdown` already owns.

## Consequences

- `header.contains(panel)` is true; `document.body` holds no menu container.
- The header box grows by the panel height while a menu is open and returns to its
  closed height on close; the card's `scrollHeight` grows with it.
- The panel inherits the card's box, padding and stacking, so no placement code,
  scroll or resize listener, or `ResizeObserver` is needed.
- The panel keeps `<section>` semantics labelled by its trigger, real headings and
  plain links, Tab order, Escape back to the trigger, outside-press close without
  moving focus, and the single-open-panel rule.
