# ADR 0002 — Node support policy

## Status

Accepted

## Context

Issue #357 reports the same warning twice per pnpm run: `Unsupported engine: wanted: {"node":">=22.23.4"} (current: {"node":"v22.23.2"})`. Three facts sit behind it.

- `package.json` declares `engines.node: ">=22.23.4"`. The floor comes from the dependency graph: `astro@7.4.13`, `@astrojs/react`, `@astrojs/prism`, and `@astrojs/telemetry` all declare `node >=22.23.4`, so the floor is not a number this repository picked and it cannot be lowered without publishing a claim the toolchain does not honor.
- `.nvmrc` pins `24`, and every CI job resolves Node through `node-version-file: .nvmrc`, so the declared floor is never exercised.
- `README.md` said "Requires Node.js `>=22.23.4` (see `.nvmrc`)", which presented a floor and a pin as if they were the same number.

The warning alone does not say what to do about it.

## Decision

1. **Floor:** `engines.node` stays `>=22.23.4`, owned by the dependency graph. It is the minimum a consumer may run and the number the package claims.
2. **Pin:** `.nvmrc` keeps `24` and is the toolchain dev and CI run. It is a pin, not the floor, and it does not widen or narrow the supported range.
3. **Documentation:** `README.md` (Install) and `docs/consumer.md` state both numbers as separate things, say which source owns each, and name `nvm install && nvm use` as the remedy. `docs/consumer-guide.mdx`, the in-catalog mirror of the guide, carries the same wording. The mirror test compares headings, hex values, and fences but not prose, so the two stay in step by hand rather than by a gate.
4. **Guard:** `scripts/node-version.mjs` runs first in `develop`, `storybook`, `storybook:build`, `test`, and `build`. It exits 1 with the remedy when the running Node is below `engines.node` or does not match the `.nvmrc` pin, and exits 0 with no output on the pin. The decision lives in one exported pure function over `(current, floor, pin)`, so unit tests pin the messages without faking `process.versions`.
5. **Tests:** `tests/node-version.test.ts` covers the three cases of the issue's matrix: below the floor, between floor and pin, at the pin.

## Consequences

- A machine below the floor now fails at the first dev command with an actionable message instead of being left with a two-line pnpm warning.
- `pnpm test` fails by design on a Node below `>=22.23.4`, which is the intended signal, not a regression.
- CI still resolves Node through `.nvmrc`, so the floor is documented and guarded locally but not exercised in CI. A Node matrix job that would verify the floor is a separate infra decision and stays out of this change.
- Moving off the pin, in either direction, is a deliberate edit to `.nvmrc` plus the matching docs; it is not something an upgrade does quietly.

## Rejected alternative

**Narrowing the floor to `24`, or widening the range to whatever runs.** Narrowing would make the floor and the pin the same number and dissolve the confusing claim, but it publishes a support claim the dependency graph does not justify: Astro 7 accepts `>=22.23.4`, and a consumer on `22.23.x` would be refused for no technical reason. Widening the floor below `22.23.4` would repeat the same mistake in the other direction and promise a Node that Astro 7 does not support. Keeping two numbers, each with a named owner, is the honest option.
