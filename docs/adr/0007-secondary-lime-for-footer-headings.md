# ADR 0007 — The PDF secondary accent Lime for footer headings

## Status

Accepted. Supersedes the value chosen in [ADR 0003](0003-brand-on-dark-for-dark-band-headings.md); the role argument of ADR 0003 stands.

## Context

Issue #94 closed with one decision on the brand green: the primary green stays the PDF ISC2 Green
`#3f8e44`, which `semantic.primary` already aliases through `primitive.color.brand.500`. The same
decision moves the green used in the footer to the PDF secondary accent Lime `#9AC23C` instead of a
tint of the primary green.

Two facts shaped the change.

- The footer heading did not carry the primary green. ADR 0003 painted it with
  `extension.color.brand-on-dark`, which aliases `primitive.color.brand.550` `#008c6e`, a tint of the
  chapter hue chosen because it was the smallest tint clearing AA at 18px (4.69:1 on `neutral.950`).
- The Lime was already in the package, as `certification.color.cc`. ADR 0005 keeps that group
  band-only, and `tests/certification-tokens.test.ts` forbade any primitive, semantic or extension
  token from carrying one of the nine certification hexes. Adopting the Lime in the general palette
  is therefore a guard change, not only a value change.

The PDF also names Cornflower, Marigold and Steel as secondary accents, and says the accents are not
replacements for the primary palette.

## Decision

1. **Primary green:** `semantic.primary` stays `primitive.color.brand.500` `#3f8e44`. The brand ramp
   is untouched, except that `brand.550` and the ramp description no longer claim the dark-surface
   heading role.
2. **Value:** `tokens/primitive/color.json` gains a `lime` group with one step,
   `primitive.color.lime.500` `#9AC23C`, described as the PDF secondary accent and as the value
   shared with `certification.color.cc`.
3. **Role:** `extension.color.brand-on-dark` keeps its role name and alias shape and points at
   `{primitive.color.lime.500}`, so `--brand-on-dark: #9ac23c` and `text-brand-on-dark` follow from
   the token with no component edit. The group description carries the measured 9.57:1 on
   `neutral.950` against the previous 4.69:1, states that the value is the same as
   `certification.color.cc` and that it is not the primary green `#3f8e44`.
4. **Certification group:** `tokens/certification/color.json` keeps `cc` at `#9ac23c` and its group
   description records that the Lime value is shared with `primitive.color.lime.500` while the
   group stays band-only, alongside the ADR 0005, `#95` and "not general UI colors" sentences.
5. **Guard carve-out:** `tests/certification-tokens.test.ts` stops flagging the one shared value in
   the primitive, semantic and extension trees and keeps forbidding the other eight certification
   hexes and the word `certification` there. A pin test asserts that `primitive.color.lime.500` and
   `certification.color.cc` resolve to the same hex, so the two trees cannot drift apart.
6. **Consumers and tests:** the footer source does not change. `tests/extension-tokens.test.ts`
   asserts the new alias, the contrast of the Lime on `neutral.950` and the emitted
   `--brand-on-dark: #9ac23c`. Cornflower, Marigold and Steel stay out of the palette, `#93` stays
   open and ADR 0004 stays as it is.

## Consequences

- Footer group headings render the PDF secondary accent Lime at 9.57:1 on the dark band, which
  clears AA at 18px with room to spare.
- `brand.550` stays in the ramp for later support use and is no longer a documented dark-surface
  role. Any other token aliasing it keeps working; `brand-on-dark` is the only alias that moved.
- The general palette now shares one hex with the certification palette. The guard narrows to that
  single value and the pin test keeps the sharing honest; the other eight certification hexes stay
  out of general-UI tokens.
- `text-brand-on-dark` is also used by the `InsightsSection` call-to-action border on hover and
  focus, so that accent follows the Lime through the same token rather than a second edit.
- `#93` (brand sign-off) remains open, and the audit page keeps its "recorded, not signed off"
  status.

## Rejected alternatives

**Keep `brand.550`.** It is what the decision on #94 replaced: the footer would keep a tint of the
primary green while the PDF accent the decision adopted goes unused.

**Use the primary green `#3f8e44`.** It reaches 4.87:1 on `neutral.950`, so the heading would pass
AA at 18px; the decision on #94 rejects it because the primary green keeps its own role and the
footer takes the secondary accent instead. ADR 0003 had already turned it down for settling the
brand-green question inside a footer heading.

**Alias `certification.color.cc` directly from the extension map.** That binds a general-UI token
to a certification-only group, which breaks the band-only rule ADR 0005 records. A primitive step
for the Lime keeps the certification group independent and gives the shared value one home that
both trees name.
