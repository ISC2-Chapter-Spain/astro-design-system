import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";
import { publicExportKeys } from "../scripts/exports.mjs";
import {
  buildDryRunPlan,
  buildReleasePlan,
  extractChangelogSection,
  preprodVersionPattern,
  registryUrl,
  releaseChangelogIssues,
  releaseMaturity,
  releasePackageIssues,
  shouldSkipPublish,
} from "../scripts/release.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packagePath = path.join(root, "packages/ui/package.json");
const changelogPath = path.join(root, "CHANGELOG.md");

async function readPackage() {
  return JSON.parse(await readFile(packagePath, "utf8"));
}

test("preprod versions are SemVer 0.y.z", () => {
  expect(preprodVersionPattern.test("0.1.0")).toBe(true);
  expect(preprodVersionPattern.test("0.0.0")).toBe(true);
  expect(preprodVersionPattern.test("1.0.0")).toBe(false);
  expect(preprodVersionPattern.test("0.1")).toBe(false);
});

test("the ui package is preprod 0.y.z, publishable, with release_maturity", async () => {
  const pkg = await readPackage();
  expect(releasePackageIssues(pkg)).toEqual([]);
  expect(pkg.release_maturity).toBe(releaseMaturity);
  expect(pkg.version).toMatch(preprodVersionPattern);
  expect(pkg.private).not.toBe(true);
  expect(pkg.publishConfig?.registry).toBe(registryUrl);
});

test("CHANGELOG documents the version and public exports without secrets", async () => {
  const pkg = await readPackage();
  const changelog = await readFile(changelogPath, "utf8");
  expect(
    releaseChangelogIssues(changelog, {
      version: pkg.version,
      exportKeys: publicExportKeys,
    }),
  ).toEqual([]);
  expect(extractChangelogSection(changelog, pkg.version)).toBeTruthy();
});

test("a changelog with a token marker fails the contract", () => {
  const issues = releaseChangelogIssues(
    "## [0.1.0]\nNODE_AUTH_TOKEN=ghp_exampleSecretValue1234567890\n`.` ./styles.css ./theme.css",
    { version: "0.1.0", exportKeys: publicExportKeys },
  );
  expect(issues).toContain(
    "CHANGELOG.md must not contain secrets or auth tokens",
  );
});

test("dry-run plan is preprod, does not publish, and lists public exports", async () => {
  const pkg = await readPackage();
  const plan = buildDryRunPlan(pkg);
  expect(plan.publish).toBe(false);
  expect(plan.force_push_main).toBe(false);
  expect(plan.release_maturity).toBe("preprod");
  expect(plan.tag).toBe(`${pkg.name}@${pkg.version}`);
  expect(plan.git_tag).toBe(`ui-v${pkg.version}`);
  expect(plan.exports).toEqual([...publicExportKeys]);
  expect(plan.registry).toBe(registryUrl);
});

test("publish plan flips publish true and keeps the same tag shape", async () => {
  const pkg = await readPackage();
  const plan = buildReleasePlan(pkg, { publish: true });
  expect(plan.publish).toBe(true);
  expect(plan.force_push_main).toBe(false);
  expect(plan.git_tag).toBe(`ui-v${pkg.version}`);
  expect(plan.registry).toBe(registryUrl);
  expect(plan.notes).toMatch(/Publish plan for main/);
});

test("publish skips when the version git tag already exists", () => {
  expect(shouldSkipPublish({ gitTagExists: true })).toBe(true);
  expect(shouldSkipPublish({ gitTagExists: false })).toBe(false);
});

test("extractChangelogSection returns the body for a version heading", () => {
  const changelog = `# Changelog

## [0.2.0] — 2026-12-02

### Added

- Something new

## [0.1.0] — 2026-12-01

### Notes

- Older
`;
  expect(extractChangelogSection(changelog, "0.2.0")).toBe(
    "### Added\n\n- Something new",
  );
  expect(extractChangelogSection(changelog, "0.1.0")).toBe(
    "### Notes\n\n- Older",
  );
  expect(extractChangelogSection(changelog, "9.9.9")).toBeNull();
});

test("private package fails the publishability contract", () => {
  const issues = releasePackageIssues({
    name: "@isc2-chapter-spain/ui",
    version: "0.1.0",
    release_maturity: "preprod",
    private: true,
    publishConfig: { registry: registryUrl },
  });
  expect(issues).toContain(
    'packages/ui must not set "private": true (publishable via publishConfig)',
  );
});
