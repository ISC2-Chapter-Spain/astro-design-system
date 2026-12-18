# ADR 0003 — A chapter-hue green role for headings on dark bands

## Status

Accepted, amended by [ADR 0007](0007-secondary-lime-for-footer-headings.md): the role and its reasoning stand, and the value moved from `brand.550` to the PDF secondary accent Lime `#9AC23C`.

## Context

Issue #367 reports that the footer group headings render white in Storybook while the live ISC2 footer shows them green. `siteFooterGroupLabelClass` set `text-background`, which resolves to `primitive.color.white`, on the footer band `bg-foreground` (`primitive.color.neutral.950`, `#0a0a0a`). The heading is `text-lg`, 18px, below the large-text threshold, so WCAG AA asks for 4.5:1.

Three facts shaped the fix.

- The chapter green `#006852` reaches only **2.92:1** on `#0a0a0a`. Painting the label with the chapter green fixes the report and fails AA.
- The ramp step that already clears AA, `brand.500` `#3f8e44`, is the hub green at hue 128 (4.87:1 on the band). Adopting it would settle the brand-green question that issue #94 owns, in a footer heading, by accident.
- The token pipeline only exposes a colour as a Tailwind utility when an alias points at it: primitives emit as `:root` custom properties, and `@theme inline` maps aliases to utilities. A new ramp step alone produces no `text-*` class.

## Decision

1. **Value:** `tokens/primitive/color.json` gains `brand.550` between `500` and `600`, value `#008c6e`. It is the smallest tint of the chapter hue, 167 degrees, that clears 4.5:1 on `neutral.950` (**4.69:1**), so the footer keeps the chapter hue rather than the hub green. The ramp `$description` records that this step is the exception to the rule that the other steps keep the OKLCH hue of `#3f8e44`.
2. **Role:** `tokens/extension/color.json` gains `brand-on-dark`, aliasing `{primitive.color.brand.550}`, which emits `--brand-on-dark`, `--extension-color-brand-on-dark` and `--color-brand-on-dark: var(--brand-on-dark)`. The name is a role, like its peers `success`, `warning` and `info`, not a component name, so any dark surface can use `text-brand-on-dark`. The family `$description` carries the measured contrast and what the value is not: not PDF ISC2 Green `#3f8e44`, not the chapter teal `#006852`.
3. **Consumer:** `siteFooterGroupLabelClass` uses `text-brand-on-dark` in place of `text-background`. The caret keeps its border and inherits the heading colour through `currentColor`. No literal hex enters the component.
4. **Dark theme:** `.dark` gets no override. Dark theme is deferred to post-0.1 (issue #95), and a second owner for the value would be a second place to keep in step.
5. **Tests:** `tests/extension-tokens.test.ts` pins the alias, the primitive hex, the contrast computed through the WCAG formula, the emitted theme declarations, and that the family description keeps both the `#95` note and the new role. `SiteFooter.test.tsx` pins the class and its absence of `text-background`; the component test cannot read the primitive tree, because `tests/primitive-tokens.test.ts` forbids any file under `packages/ui/src` from naming `tokens/primitive`.

## Consequences

- Footer group headings clear AA in the chapter hue, and the emitted theme carries the token for any later dark band.
- `brand.550` is a derived value, not a sourced swatch. Issue #94 still owns the brand green: if it moves `brand.500`, step 550 keeps its value; if it renames ramp steps, the extension alias follows with one line.
- White on `brand.500` (`#3f8e44`) is 4.07:1 and fails at 18px. Any other place that reaches for white on the hub green inherits that failure and should move to this role or to a darker step.
- `packages/ui/dist/tokens.theme.css` is generated, not tracked, so the declared value lives in the primitive tree and in the token tests, not in a committed theme file.

## Rejected alternative

**Add a `color.text.*` text family for the chapter green.** `docs/non-goals.mdx` excludes that family on purpose, and the extension map is already the sanctioned home for role colours outside the shadcn semantic set. **Use `brand.500` because it already passes.** It passes at hue 128 while the reference shows the chapter teal, and it would pre-empt issue #94. **Put the hex in the component.** It would bite us the next time the value moves, and the primitive tree is where a colour is declared.
