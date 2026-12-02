# Changelog

All notable changes to `@isc2-chapter-spain/ui` are documented here.
The package stays on SemVer `0.y.z` while `release_maturity` is `preprod`.
Do not put registry tokens, personal access tokens, or other secrets in this file.

## [0.1.0] — 2026-12-01

First preprod releasable slice for chapter-site consumers.

### Public exports

- `.` — `@isc2-chapter-spain/ui` component and type entry (`src/index.ts`)
- `./styles.css` — Tailwind / globals entry (`src/styles/globals.css`)
- `./theme.css` — generated token theme (`dist/tokens.theme.css`)

Primitive token JSON under `tokens/` is not a public export.

### Added

- Tokens theme emit and semantic / extension utilities for consumers
- Particles, atoms, molecules, organisms, templates, and `/ds` demo pages shipped in the public entry
- Email, LinkedIn, and PDF print-CSS shells as presentational surfaces (no send, LinkedIn API, or print vendor)

### Notes

- Maturity: `preprod` only — `1.y.z` needs an explicit promotion
- First publish target for GitHub Packages (`https://npm.pkg.github.com`); merge to `main` with this version tags `ui-v0.1.0` and runs `pnpm publish` when the tag is new
