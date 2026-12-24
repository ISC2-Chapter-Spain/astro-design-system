# ADR 0015 — The certification icon atom traces the generic frame, not a certification mark

## Status

Accepted. Amends [ADR 0006](0006-certification-marks-not-bundled.md).

## Context

ADR 0006 forbids bundling the nine ISC2 certification marks, and issue #371 closed without assets. Issue
#517 asked for a small certification icon in the design system and supplied the reference asset it must
follow: a 225 x 225 PNG served from the ISC2 Sitecore CDN
(`.../media/Project/ISC2/Main/Media/certifications/Certs/ai/New-Cert-3D224x224.png?h=225&iar=0&w=225`),
downloaded on 2025-12-23.

Measured on that asset, the artwork is monochrome light gray (`#F1F1F1`) on transparency with no saturated
pixel anywhere. Its box is x 45..177, y 45..174 inside the 225 canvas. The shape is one rounded-square
outline frame with a stroke of about 13 px, cut twice around the bottom-right corner: a horizontal gap on the
right edge at y 115..122 and a vertical gap on the bottom edge at x 116..124. The corner arc between those
two gaps is the only region a variant colors.

Issue #524 re-measured the same file before redoing the trace, and the first reading was too tight: the
sub-pixel edges of the export put the outer box at x 45..178, y 45..175 with a corner radius of 27 (not 18),
the inner window at x 58..166, y 57..163 with a corner radius of 16 (not 5), the right gap at y 115..123
and the bottom gap at x 116..125. The same reading found a 1 px dark outline along every edge of the
silhouette and two shadows the first trace did not carry.

The two facts that matter are what the asset does not contain and where it comes from. It is a generic
rounded-square frame, not one of the nine registered certification marks: it carries no ISC2 mark, no
certification logo, no acronym glyph and no artwork that distinguishes one certification from another. The
nine variants differ only in the color of the bottom-right fragment, and that color comes from the palette
ADR 0005 already ships for the certification band.

## Decision

1. **The package ships `CertificationIcon`, an inline traced frame.** The atom
   (`packages/ui/src/components/atoms/certification-icon/`) renders one `<svg viewBox="0 0 225 225">` with
   two `<path>` elements, the frame and the bottom-right fragment, traced from the geometry measured above.
   It is a generic frame, not a reproduction of a certification mark, and issue #371 stays closed without
   assets.
2. **ADR 0006's ban stays in force.** No certification mark, logo or badge, traced or raster, enters
   `packages/ui/src/assets/` or any component, story or demo, and no certification name artwork is drawn. The
   rule that a written grant from ISC2 is the only route back is unchanged.
3. **The frame paints white inside a one-pixel black border, with the asset's two shadows.** The frame path
   carries `fill-white-00`, fixed on the path, so a caller-supplied `className` only sets size or layout and
   can no longer change the frame color. Every edge of the silhouette, the outer contour, the inner window
   and both sides of each gap, carries `stroke-black-100` at `stroke-width` 1 with
   `vector-effect="non-scaling-stroke"`, so the rule stays one CSS pixel at any icon size instead of
   shrinking with the 225 grid. The fragment path reads `var(--certification-<id>)`, the custom property the
   token build already emits for the nine values in `tokens/certification/color.json`. Measured on the
   asset, the frame darkens toward its inner contour within about three units on the top band, both side
   bands and the inner edge of the fragment's vertical leg, the bottom band under the window stays clean, and
   one soft shadow sits below the bottom stroke, reaching about x 12..216 and fading within about five rows
   with nothing above the top edge or beside the vertical edges. The atom traces the inner-face shadow as
   three stacked bands (`fill-foreground/5` each, one unit further from the contour than the last) and the
   base shadow as two ellipses (`fill-foreground/40` for the under-edge and `fill-foreground/8` for the
   tail), which replaces the stroked inner rim and the two ellipses of #522 with plain geometry that needs no
   filter, no clip path and no element id. The faint full-canvas band of the raster export is not reproduced.
   No token value changes, no new token group appears, and nothing is aliased into `semantic.*` or
   `extension.*`.
4. **The atom owns its id union and stays in the atoms tier.** `CertificationIconId` is declared inside the
   atom so it does not import from an organism; `CertificationIcon.test.tsx` asserts its list equals
   `certificationIds` from the certification header module, so the two cannot drift. No tier exception is
   added to `tests/composition.test.ts`.
5. **The icon is decorative.** It is `aria-hidden="true"`, `focusable="false"`, carries no `<title>` and no
   `role="img"`. A page that relies on the certification names it in text; the icon never supplies the
   accessible name.
6. **Wiring it into a certification surface is a separate issue.** `CertificationHeader`, the page demos
   and the templates keep naming the certification in text and do not render the atom yet.

## Consequences

- The design system gains one atom and one color-variant record without a new token, a new dependency or a
  composition exception; the atom count moves from 18 to 19 in `docs/non-goals.mdx`.
- The non-goal on certification marks is narrowed in wording rather than removed: the package ships a generic
  traced frame with a colored corner fragment, and still ships no certification mark.
- The frame reads on any surface: white on dark and colored backgrounds, and its black border, inner-face
  shadow and base shadow on white, so a caller no longer picks the frame color through the text color. The
  border keeps its one-pixel weight at `size-6`, so the outline stays visible at the default icon size.
- Callers must supply the certification name in text, because the icon is hidden from assistive technology.
- A future change that adds an acronym, a glyph or any identifier to the frame would leave this ADR and
  re-enter the ADR 0006 analysis.

## Rejected alternative

**Order the nine certification marks as SVGs behind a `certification` prop.** ADR 0006 already rejected a
local trace of a mark: the restriction attaches to the mark, not the file format, and a published design
system is product-related material. **Trace the whole asset including any colored pixel.** The reference has
no saturated pixel; inventing one per certification would be the same mark-plus-color composition the
regulations forbid. **Add nine semantic color tokens for the fragment.** ADR 0005 keeps the certification
palette out of `semantic.*` and `extension.*`, and the token build already exposes the nine values as
`--certification-<id>`, so reading them directly adds no value duplication.
