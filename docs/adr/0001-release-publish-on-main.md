# ADR 0001 — Release publish on merge to main

## Status

Accepted

## Context

Issue #265 requires a real preprod publish for `@isc2-chapter-spain/ui` after merge to `main`: SemVer `0.y.z`, adequate `CHANGELOG.md`, git tag / GitHub Release, and `pnpm publish` to an npm-compatible registry. The repo already ships a SemVer + changelog dry-run (`pnpm release:check`, #91). The package was marked `"private": true`, so it could not publish.

## Decision

1. **Version ownership:** Humans bump `packages/ui/package.json` `version` and add the matching `CHANGELOG.md` section on the **releasing PR**. The publish job does not open version commits on `main`.
2. **Tooling:** Extend `scripts/release.mjs` (check + prepare-publish) instead of adopting Changesets / release-please / semantic-release. Acceptance is behavioral; the existing gate already encodes preprod policy.
3. **Registry:** Publish to **GitHub Packages** (`https://npm.pkg.github.com`) for `@isc2-chapter-spain`. Not public npmjs.org unless a later explicit decision says otherwise.
4. **Publishability:** Remove `"private": true` from `packages/ui` and set `publishConfig.registry` (+ `access: restricted`). Root and docs packages stay private.
5. **Skip:** If git tag `ui-vX.Y.Z` already exists on `origin`, the publish job no-ops (no republish).
6. **Auth:** Actions uses `NODE_AUTH_TOKEN` when that repository secret is set; otherwise `github.token` with `packages: write`. Never commit tokens.

## Consequences

- PR gate `release` still fails without a changelog section / valid `0.y.z` / secrets in the changelog / missing publishConfig.
- First green push to `main` for an untagged version publishes that version.
- Promoting to `1.y.z` / `release_maturity: production` remains a separate decision.
