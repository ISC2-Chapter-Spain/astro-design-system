# ADR 0013 — InsightCard accessible name follows the card content order

## Status

Accepted. Binds `InsightCard` in
`packages/ui/src/components/molecules/insight-card`.

## Context

`InsightCard` built `aria-labelledby` from three generated ids in the order
title, date, category, and put it on the card anchor. The card shows the date,
the optional category after an `aria-hidden` bullet, and the title, so the
accessible name led with the title and did not contain the visible link text in
the order a reader sees it. axe-core `label-content-name-mismatch` (WCAG 2.5.3,
Label in Name, AA) reported serious nodes on every card in `HomeDemo` and
`InsightsIndexDemo`, in Spanish and English, at 375 and 1280. The jsdom a11y
suite cannot see that rule because it needs layout.

## Decision

Drop `aria-labelledby` from the card anchor together with the three ids and the
`useId` call, so the accessible name comes from the card content in DOM order:
the date, the optional category, and the title. Two small details follow from
that choice:

- The thumbnail wrapper is `aria-hidden`, so the image `alt` does not lead the
  name. The `alt` attribute stays on the image exactly as the caller passed it.
- A single space text node sits between the `time` element and the bullet. The
  metadata row is a flex container, and a whitespace-only text node in a flex
  container is not rendered, so the visual row does not move; in the accessible
  name it keeps the word boundary between the date and the category that the
  old `aria-labelledby` join supplied.

Rejected alternatives:

- Keeping `aria-labelledby` with the ids reordered to date, category, title
  produces the same name with more plumbing and still leaves the image `alt`
  outside the name for no visible reason.
- Marking the date and the category `aria-hidden` so the name is the title
  alone hides information the reader needs.
- Moving the title above the date changes the reference design.

ADR 0008 belongs to #443 and ADR 0010, 0011 and 0012 were taken after this
issue was written, so the decision is recorded here as 0013.

## Consequences

The visible text of the card is part of the accessible name, in the order it
appears. The bullet stays hidden and the image `alt` stays on the image without
entering the name. `InsightCard.a11y.test.tsx` computes the name from content
through axe-core and pins the order, the hidden bullet, the image `alt`, and a
clamped long title; an extra test pins the label-in-name property. The card
keeps one anchor, its slots, its `time` element, its layout, and its props.
