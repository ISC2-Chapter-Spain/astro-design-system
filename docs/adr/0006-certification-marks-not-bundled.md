# ADR 0006 — Certification marks are not bundled

## Status

Accepted. Amended by [ADR 0015](0015-certification-icon-atom.md): the package ships a generic
traced rounded-square frame with a colored corner fragment, and bundles no certification mark.

## Context

Issue #366 shipped the certification header in the certification's own color, and issue #371 asked for the
certification marks to ride along: nine SVGs under `packages/ui/src/assets/certifications/`, local
reproductions of the raster served on each isc2.org certification page, because no vector exists upstream.
The question this ADR answers is whether the package may bundle those marks at all.

The answer comes from ISC2's own terms, checked on 2026-12-17 and quoted verbatim below.

`https://www.isc2.org/policies-procedures/copyright-information`, checked 2026-12-17:

> Use of the ISSAP, ISSEP, ISSMP, CISSP, CCSP, CSSLP, CGRC, HCISPP, SSCP and CC marks and logos is
> authorized for certified individuals ONLY and strictly governed by the official ISC2 Logo Usage
> Guidelines.

> ISC2, Inc. will consider the authorization for use of the marks below or material from this website only
> upon receipt of a written request. Unauthorized use of the ISC2 marks is strictly prohibited.

`https://www.isc2.org/policies-procedures/member-policies`, the page that carries the Regulations Governing
Use of Certification Marks, checked 2026-12-17:

> Only those individuals that have met the specific certification requirements established by ISC2 are
> certified by ISC2. Those who meet these standards ("Certified") are authorized to use the appropriate
> Mark(s).

> Certified may use the Mark only on business cards, letterhead, marketing material, and resumes to
> indicate that they are an ISC2 certification holder. Certified may not use the Mark on any product or
> product-related material or in a trade or business name, domain name, product or service name, email
> address, logo, trade dress, design, or slogan.

> Certified may not combine the Mark with any other object, including, but not limited to, other logos,
> icons, words, graphics, photos, slogans, numbers, design features, symbols, or website audio files (i.e.
> mixing another logo with a Mark to create a variation).

`https://www.isc2.org/policies-procedures/isc2-chapter-policies`, clause 15, checked 2026-12-17. This is the
only mark license a chapter holds:

> ISC2 hereby grants to the Chapter a non-exclusive, revocable, non-transferable, limited license to use the
> ISC2 logo, the names "ISC2" and "International Information Systems Security Certification Consortium,"
> and any other presentation of the ISC2 acronym (the "ISC2 Marks") solely for the purpose of indicating
> affiliation of the Chapter to ISC2 as set forth in this Charter.

Three consequences follow from that wording. The certification marks are licensed to certified individuals
only, not to chapters and not to this project. The licensed use is "business cards, letterhead, marketing
material, and resumes to indicate that they are an ISC2 certification holder", and it is forbidden "on any
product or product-related material". And a chapter's own license covers the ISC2 word and the chapter logo
for affiliation, which names neither of the nine certifications and does not extend to them.

Two more facts sit beside the license. This package is a published npm package, `@isc2-chapter-spain/ui`, and
a design system that renders marks into consumer pages is product-related material by any reading. And the
nine assets #371 asks for are local reproductions of the served rasters: tracing or redrawing a registered
mark does not create a new work free of the restriction, and the regulations also forbid combining a mark
with any other object.

## Decision

1. **The package bundles no certification mark.** No SVG, PNG, or traced vector of the nine certification
   marks enters `packages/ui/src/assets/`, and no component, story, or demo renders one. `#371` closes with
   this ADR instead of an asset landing.
2. **A local reproduction is not an alternative route.** Tracing or redrawing the raster produces a
   derivative of the mark, and the restriction attaches to the mark, not to the file format: the terms
   forbid the mark "on any product or product-related material" whether it arrives as PNG or as SVG.
3. **The chapter's mark license does not reach them.** Clause 15 licenses the ISC2 logo, the word ISC2, and
   the ISC2 acronym for affiliation. The certification marks are separate marks with a separate, narrower
   license, and this project holds neither.
4. **The header ships colour and text, and no mark.** `CertificationHeader` keeps the certification's own
   background color from ADR 0005 and renders the certification name as real text, which is what the issue's
   acceptance asked for as the label. A certification name in text is not one of the registered marks.
5. **The only route back is written authorization from ISC2.** The copyright page names the mechanism: ISC2
   "will consider the authorization for use of the marks below or material from this website only upon
   receipt of a written request". A written grant that covers this package supersedes this ADR; until it is
   filed in the repository, no mark ships.
6. **The non-goal says so.** `docs/non-goals.mdx` carries the boundary with `#371` and this ADR beside the
   certification palette bullet, so the exclusion is advertised where the palette exception is.

## Consequences

- `#366` ships the certification band without a mark. Nothing in the package needs to change: the header
  was built with the certification name as text and never referenced a logo.
- The IE/legal exposure of a traced mark in a published npm package and its consumer pages is avoided.
- Any later certification surface — a badge, a diploma, a social post — inherits this boundary, and issue
  #371's out-of-scope list already named those compositions.
- The nine colors stay: ADR 0005 covers colors, which ISC2's terms do not restrict the same way, and the
  chapter's brand use permission in ADR 0004 covers the chapter's use of the ISC2 brand for chapter matters.
  This ADR narrows the certification marks only.
- If the chapter wants certification marks in its own study material, the route is a written request to
  ISC2 and a new ADR quoting the grant, not a local trace.

## Rejected alternative

**Ship locally traced SVGs and label them as reproductions.** The regulation restricts the mark on
product-related material, and a trace is a reproduction of the mark; the label would document the risk
rather than remove it. **Rely on the chapter permission in ADR 0004.** That permission covers the ISC2 brand
for chapter matters; the Certification Marks regulations license the marks to certified individuals only and
carve product material out explicitly, so the brand permission does not carry them. **Use the marks only in
Storybook stories and keep them out of the package.** Storybook is published from this repository and its
static build is a public surface; the restriction is about the material, not about which build step copies
the file. **Combine each mark with the chapter logo or a colored band to make it legible.** The regulations
forbid combining a Mark with any other object, so the legibility fix that #371 anticipated is itself
excluded.
