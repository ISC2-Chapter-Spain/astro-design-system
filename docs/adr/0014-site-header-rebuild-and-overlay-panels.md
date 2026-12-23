# Site header panels overlay the page below the nav

## Status

Accepted. Supersedes [ADR 0008](0008-grouped-menu-panel-renders-inside-the-header.md).

## Context

The `SiteHeader` rebuild (#484) splits the header into one sticky element with a gray
utility bar, a navigation row, and the search and menu panels mounted as siblings of
those rows inside a relative wrapper.

ADR 0008 kept the grouped menu panel in the card's flow so the header grew to hold
it. The rebuild changes the header from an inset floating card to a sticky band that
spans the viewport width, and it keeps the search and menu panels as the two panels
`SiteSearch` (#481) and `SiteHeaderMenu` (#482) already ship: absolutely positioned
below the header box, hidden with `display: none` when closed. Keeping the flow model
of ADR 0008 would have meant two different layout rules for the two panels and a
header that changes height whenever a panel opens.

## Decision

The rebuilt structure is `header > div > [div (gray utility bar), nav, SiteSearch,
SiteHeaderMenu]`. The border sits on `header`, the `p-8` padding on the `nav`, and the
`SiteHeaderMenu` panel uses `p-8 pt-0` so the panels read as part of the header spacing.
The header is sticky at the top with `z-index` 1001; the utility bar is a sibling of the
nav inside the outer `div`, and the mobile panel is gone.

Both panels are absolutely positioned at `top-full` inside a `relative` wrapper in the
header, so they render below the navigation row, overlay the page, and leave the
header box height unchanged between the closed and open states.

`SiteHeader` owns the open state of both panels: opening the search closes an open
menu, opening a menu closes the search, and each trigger reports its state through
`aria-expanded`. `SiteSearch` and `SiteHeaderMenu` keep their own panel behaviour —
outside press, Escape, route change, and `display: none` when closed.

The header keeps its bottom border while a panel is open, and the panels carry no
border of their own.

## Alternatives rejected

- **Keeping the panel in the card's flow (ADR 0008).** It makes the header jump in
  height, and it contradicts the search panel, which already overlays the page.
- **Portaling the panel to a body container.** It detaches the panel from the header
  subtree, which the human rejected in #472.
- **Letting the panels own the single-open rule.** Two independent panel components
  cannot see each other, so the exclusivity has to live in the header.

## Consequences

- The header height and `scrollHeight` stay the same whether a panel is open or
  closed; the panels cover the page content below the nav.
- `header.contains(panel)` stays true, and no element outside the header carries the
  menu or search panel.
- The single-open rule is header state, not panel state, so a consumer that renders
  `SiteSearch` or `SiteHeaderMenu` alone still gets each panel's own open, close and
  focus behaviour.
- The mobile panel is gone: the header renders the same structure at every width.
