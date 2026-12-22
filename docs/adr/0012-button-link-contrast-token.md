# ADR 0012 — Button link text uses a dedicated link token instead of primary

## Status

Accepted. Binds `Button` in `packages/ui/src/components/atoms/button` and the
`link` semantic color token.

## Context

The `link` button variant painted `text-primary`, and `primary` aliases
`primitive.color.brand.500` (`#3f8e44`). The `link` variant renders at
`text-sm` (14px), so WCAG 1.4.3 AA asks for a contrast ratio of at least 4.5:1.
White on `#3f8e44` is 4.07:1 and the same green on `muted` (`#f5f5f5`) is
3.73:1, so link text on a light surface failed AA. The `primary` fill is
correct: `primary-foreground` is black and black on `#3f8e44` is 5.16:1.

The issue asked for the `link` variant to clear AA without changing
`--primary` or the filled default variant. Three options were considered.

## Decision

Add one semantic color token, `semantic.color.link`, aliasing
`primitive.color.brand.600` (`#2f7434`), and map it to `--link`, the
`@theme inline` utility `text-link`, and the shadcn-compatible name. The
`link` variant paints `text-link` and keeps `underline-offset-4` and
`hover:underline`; `--primary`, the default fill, and `primary-foreground`
stay unchanged.

`#2f7434` gives 5.72:1 on `background` (`#ffffff`) and 5.25:1 on `muted`
(`#f5f5f5`), so the link clears AA on both light surfaces.

## Alternatives rejected

- **Darken `--primary` until white clears AA.** White on a fill needs a
  luminance at or below 0.183, and the black `primary-foreground` text on the
  same fill needs a luminance at or above 0.175. No brand step lands in that
  band (`brand.550` is 4.22:1 with white and `brand.600` is 3.67:1 with black),
  and the issue excludes changing `primary-foreground` or the default pairing.
- **Paint the link black or the plain foreground.** It clears contrast but
  drops the green that tells a reader the text is a link, and the chapter site
  keeps green for links.
- **Reuse `brand.700` (`#135d1c`).** It reaches 8.05:1 on white but moves the
  link colour two steps away from `primary`, so links and buttons no longer
  read as the same brand accent.

## Consequences

- The `link` variant and any consumer text that wants AA link green use
  `text-link`. Docs, the token table, and `tests/semantic-tokens.test.ts` pin
  `#2f7434` and both ratios.
- `link` is a plain semantic color alias, like `primary`, so dark theme work
  and the `.dark` block stay deferred to post-0.1.
- The axe `color-contrast` rule stays disabled in jsdom, so the guard is the
  computed ratio in the token test, not an automated browser check.
