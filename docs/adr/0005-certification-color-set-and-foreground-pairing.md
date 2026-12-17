# ADR 0005 — Certification color set and foreground pairing for the certification header

## Status

Accepted

## Context

Issue #366 adds a certification header: one block whose background is the certification's own color,
carrying the certification name and the page action. Two sets of certification colors exist in the
record, and they disagree.

**The PDF set**, recorded in `docs/brand-audit.md` under "PDF certification colors": CISSP `#3f8e44`
(ISC2 Green), CC `#9AC23C` (Lime), SSCP `#F07133` (Tangerine), CSSLP `#ECC623` (Marigold), CCSP
`#0099d7` (Cobalt), CGRC `#5466AE` (Cornflower) and HCISSP `#C64588` (Azalea). The Brand Guidelines
say each color "should only be used in marketing communications for that certification".

**The live set**, read from each isc2.org certification page's `backgroundColorSelector` metadata,
covering the nine certifications the chapter publishes:

| Certification | Masthead hex | Palette name    | ISC2 foreground | White contrast | Black contrast |
| ------------- | ------------ | --------------- | --------------- | -------------- | -------------- |
| CC            | `#9AC23C`    | CC Lime         | `#000`          | 2.07           | 10.16          |
| SSCP          | `#EF6B2A`    | SSCP Tangerine  | `#FFF`          | 3.09           | 6.81           |
| CISSP         | `#468145`    | CISSP Green     | `#FFF`          | 4.68           | 4.49           |
| CCSP          | `#007FAD`    | CCSP Cobalt     | `#FFF`          | 4.53           | 4.64           |
| CGRC          | `#5466AE`    | CGRC Cornflower | `#FFF`          | 5.40           | 3.89           |
| CSSLP         | `#EEBE36`    | CSSLP Marigold  | `#000`          | 1.74           | 12.05          |
| ISSAP         | `#02987A`    | ISSAP Green     | `#FFF`          | 3.64           | 5.77           |
| ISSEP         | `#98A726`    | ISSEP Olive     | `#FFF`          | 2.66           | 7.89           |
| ISSMP         | `#14652B`    | ISSMP Green     | `#FFF`          | 7.18           | 2.93           |

Three of the nine pair white text on the band and fail AA for normal text: SSCP 3.09, ISSAP 3.64 and
ISSEP 2.66. Replicating ISC2's foreground pairing verbatim would ship a defect.

Three constraints frame the decision:

- `docs/non-goals.mdx:29` states "No certification palette. PDF Lime, Marigold, and Cornflower are not
  general UI colors."
- Issue #96 asked whether package v1 carries certification color primitives, and on 2026-12-17 the
  human decided it does: the nine live values above, and the live set over the PDF set.
- HCISSP is listed by the PDF but isc2.org no longer serves a page for it, so it is not one of the nine.

## Decision

1. **The live isc2.org set wins.** The nine hexes in the table above are the certification colors the
   package carries. They are the colors the chapter's own certification pages show today, and they
   cover nine certifications where the PDF set covers seven.
2. **The nine values live in a scoped certification group, outside `primitive.color`**: they are not
   general UI colors, and reachability from a general-UI token is exactly what the non-goal forbids.
   The group sits in `tokens/certification/color.json` under `certification.color.<id>`. `cssAlias` in
   `scripts/tokens.mjs` maps that prefix to a `--certification-<id>` variable, so the theme layer emits
   `--color-certification-<id>` and the `bg-certification-<id>` utilities; without the branch the group
   would emit `--certification-color-<id>` and no utility at all. The prefix keeps the aliases out of
   the bare `--cc` namespace. A test asserts that no primitive carries any of the nine hexes and that no
   `semantic.*` or `extension.*` token aliases one of them.
3. **Foreground pairing is data, and ISC2's own pairing is the first choice.** The header keeps ISC2's
   foreground where that pairing clears 4.5:1 for normal text, and flips to the other of white and black
   where it does not. That yields black on CC, SSCP, CSSLP, ISSAP and ISSEP, and white on CISSP, CCSP,
   CGRC and ISSMP. Both a unit test per row and the computed ratio in that test pin the pairing.
4. **The component takes the certification, not a color.** `CertificationHeader` has an explicit
   `certification` prop over the nine; there is no free-form color prop and no `className` override of
   the background. The certification name renders as real text, so it is selectable and translatable.
5. **The non-goal gains a scoped exception.** `docs/non-goals.mdx` keeps the sentence true for general
   UI and adds that the nine live colors ship only for `CertificationHeader`, are never aliased from
   `semantic.*` or `extension.*`, and are cited to issue #96.
6. **The audit keeps the PDF rows as the PDF record** and adds the nine live rows with their provenance:
   the live set is what ships, and the PDF table is what the guidelines print.

## Consequences

- The certification header ships with nine verified pairings; the lowest is CCSP white at 4.53:1, and
  the three ISC2 pairs that failed AA are the ones that flipped.
- The PDF hexes stay documented but unreachable from code. Nothing aliases them, and HCISSP enters no
  token.
- `primitive.color.brand.500` (`#3f8e44`) stays where issue #94 owns it. The PDF set would have put the
  same hex into the certification group as ISC2 Green, giving the contested brand green a second owner.
- The certification utilities are emitted for the whole package. Any component that reaches for them
  outside the header contradicts the amended non-goal, which is a review finding rather than a build
  error.
- Certification logos and badges stay out: issue #371 owns that question, and upstream serves PNG only.

## Rejected alternative

**Ship the PDF set.** It covers seven certifications, includes HCISSP which has no live page, and its
CISSP green `#3f8e44` is the same value as `brand.500`, the hub green issue #94 has not settled; carrying
it as ISC2 Green would give that value a second, differently motivated owner. **Copy ISC2's foreground
pairing verbatim.** It fails AA for normal text on SSCP, ISSAP and ISSEP. **Put the nine values in
`primitive.color`.** It makes them general UI colors, which the non-goal forbids and which the issue
explicitly excludes. **Leave the colors to the brand audit and let the header take a hex.** It would
put a literal value in the component and lose the per-row verification the issue asks for.
