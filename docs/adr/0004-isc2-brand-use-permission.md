# ADR 0004 — ISC2 brand use: permission recorded, scope limited to chapter matters

## Status

Accepted

## Context

`docs/brand-audit.md` sampled the ISC2 brand and left every value unsigned. Issue #93 names three
conditions before the audit can be called signed off: the audit reviewed by Alejandro Cadarso, the
written OK recorded as an issue comment or a linked decision, and the contested green hex accepted or
replaced (#94). Until now the system used the brand with no recorded permission at all.

The chapter now holds ISC2's permission to use its brand in this design system, limited to chapter
matters. The scope limit is the grant's own wording: "exclusively for chapter matters" (the chapter
stated it in Spanish as "exclusivamente para temas del Capítulo"). No wider use was granted.

## Decision

1. **The permission is recorded as the written OK for condition 2 of #93.** That condition accepts an
   issue comment or a linked decision, and this file is the linked decision.
2. **The scope limit travels with the permission.** Brand use covered here is the chapter's own: this
   design system and the chapter surfaces that consume it. Any surface that is not the chapter's own
   is not covered by this grant and needs its own permission from ISC2.
3. **The permission is not the token sign-off.** #93's remaining conditions stay open — the audit
   review by Alejandro Cadarso and the contested green (#94) — so `primitive.color.brand.500`
   (`#3f8e44`) stays provisional and the README keeps its pending wording, narrowed to say that brand
   use is permitted while token sign-off is open.
4. **Provenance.** The permission is recorded from the chapter's statement during backlog planning on
   2026-12-17. The written instrument from ISC2 is not filed in this repository yet; when it is, attach
   its path or link here rather than restating its terms in a second place.

## Consequences

- The chapter's design system, emails, LinkedIn templates and PDF templates use the ISC2 brand under a
  recorded permission rather than an assumption, and the record is diffable and linkable.
- Permission to use the brand does not decide which green the token system adopts. `#94` still owns
  that choice, and this record neither accepts nor replaces the hub green.
- A consumer outside the chapter cannot point at this ADR to justify brand use: the grant is scoped to
  chapter matters.
- The brand contact printed in the Brand Guidelines PDF, `Brand@isc2.org`, remains the route for any
  use this grant does not cover.

## Rejected alternative

**Post the permission as an issue comment only.** #93 accepts a comment or a linked decision, so a
comment would satisfy the condition, but it cannot be diffed, cited from `docs/brand-audit.md`, or
kept in step with the audit's status line. **Treat the permission as the full sign-off and remove the
README pending banner.** Two of #93's three conditions are still open, and dropping the banner would
claim brand-final tokens the audit has not signed. **Leave the permission out of the repository.**
An unwritten grant is indistinguishable from an assumption the next time someone audits the logo and
colour usage.
