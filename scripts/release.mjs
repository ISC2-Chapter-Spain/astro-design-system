import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { publicExportKeys } from "./exports.mjs";

const repoRoot = path.resolve(import.meta.dirname, "..");
const packagePath = path.join(repoRoot, "packages/ui/package.json");
const changelogPath = path.join(repoRoot, "CHANGELOG.md");
const outDir = path.join(repoRoot, "release/out");
const artifactPath = path.join(outDir, "dry-run.json");
const publishPlanPath = path.join(outDir, "publish-plan.json");

/** Preprod maturity marker required on the ui package. */
export const releaseMaturity = "preprod";

/** SemVer 0.y.z only — 1.y.z needs an explicit promotion outside this gate. */
export const preprodVersionPattern = /^0\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

/** Org npm-compatible registry for @isc2-chapter-spain (GitHub Packages). */
export const registryUrl = "https://npm.pkg.github.com";

const secretRejection =
  /\b(ghp_|github_pat_|npm_[A-Za-z0-9]{20,}|NODE_AUTH_TOKEN\s*=\s*\S+|Bearer\s+[A-Za-z0-9._-]+)\b/i;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function relative(file) {
  return path.relative(repoRoot, file);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Validate preprod versioning fields on the ui package.
 * Returns human-readable issues. An empty array means the contract holds.
 */
export function releasePackageIssues(pkg) {
  const issues = [];
  if (pkg.name !== "@isc2-chapter-spain/ui") {
    issues.push("name must be @isc2-chapter-spain/ui");
  }
  if (
    typeof pkg.version !== "string" ||
    !preprodVersionPattern.test(pkg.version)
  ) {
    issues.push("version must be SemVer 0.y.z (preprod)");
  }
  if (pkg.release_maturity !== releaseMaturity) {
    issues.push(`release_maturity must be "${releaseMaturity}"`);
  }
  if (pkg.private === true) {
    issues.push(
      'packages/ui must not set "private": true (publishable via publishConfig)',
    );
  }
  const publishRegistry = pkg.publishConfig?.registry;
  if (publishRegistry !== registryUrl) {
    issues.push(
      `publishConfig.registry must be "${registryUrl}" (GitHub Packages)`,
    );
  }
  return issues;
}

/**
 * Validate CHANGELOG.md covers the version and public exports, with no secrets.
 */
export function releaseChangelogIssues(changelog, { version, exportKeys }) {
  const issues = [];
  if (typeof changelog !== "string" || changelog.trim().length === 0) {
    return ["CHANGELOG.md is empty"];
  }
  if (secretRejection.test(changelog)) {
    issues.push("CHANGELOG.md must not contain secrets or auth tokens");
  }
  if (
    !changelog.includes(`## [${version}]`) &&
    !changelog.includes(`## ${version}`)
  ) {
    issues.push(`CHANGELOG.md must document version ${version}`);
  }
  for (const key of exportKeys) {
    const needle = key === "." ? "`@isc2-chapter-spain/ui`" : `\`${key}\``;
    const alt = key === "." ? "`.`" : key;
    if (
      !changelog.includes(needle) &&
      !changelog.includes(alt) &&
      !changelog.includes(key)
    ) {
      issues.push(`CHANGELOG.md must mention export ${key}`);
    }
  }
  return issues;
}

/**
 * Extract the CHANGELOG.md body for one version heading (without the heading).
 * Returns null when the section is missing.
 */
export function extractChangelogSection(changelog, version) {
  if (typeof changelog !== "string" || typeof version !== "string") {
    return null;
  }
  const heading = new RegExp(
    `^## (?:\\[${escapeRegExp(version)}\\]|${escapeRegExp(version)})[^\\n]*\\n`,
    "m",
  );
  const match = heading.exec(changelog);
  if (!match) {
    return null;
  }
  const start = match.index + match[0].length;
  const rest = changelog.slice(start);
  const nextHeading = /^## /m.exec(rest);
  const body = (nextHeading ? rest.slice(0, nextHeading.index) : rest).trim();
  return body.length > 0 ? body : null;
}

/**
 * Build the tag/publish plan shape used by the PR dry-run and the main publish job.
 * Does not create tags or publish by itself.
 */
export function buildReleasePlan(pkg, { publish }) {
  const version = pkg.version;
  const willPublish = publish === true;
  return {
    package: pkg.name,
    version,
    release_maturity: pkg.release_maturity,
    tag: `${pkg.name}@${version}`,
    git_tag: `ui-v${version}`,
    registry: registryUrl,
    publish: willPublish,
    force_push_main: false,
    exports: [...publicExportKeys],
    notes: willPublish
      ? "Publish plan for main. Creates git tag + GitHub Release and runs pnpm publish when the version tag is new. Tokens stay in Actions secrets. 1.y.z requires explicit promotion."
      : "Dry-run only. No git tag created. No package published. Publish tokens stay in Actions secrets. 1.y.z requires explicit promotion.",
  };
}

/**
 * Dry-run plan written by `pnpm release:check` on PRs (publish: false).
 */
export function buildDryRunPlan(pkg) {
  return buildReleasePlan(pkg, { publish: false });
}

/**
 * Whether the publish job should no-op because this version was already released.
 */
export function shouldSkipPublish({ gitTagExists }) {
  return gitTagExists === true;
}

async function fileExists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function loadValidatedPackageAndChangelog() {
  let pkg;
  try {
    pkg = JSON.parse(await readFile(packagePath, "utf8"));
  } catch {
    fail(`${relative(packagePath)} is missing`);
  }

  const packageIssues = releasePackageIssues(pkg);
  if (packageIssues.length > 0) {
    for (const issue of packageIssues) {
      console.error(issue);
    }
    process.exit(1);
  }

  if (!(await fileExists(changelogPath))) {
    fail(`${relative(changelogPath)} is missing`);
  }
  const changelog = await readFile(changelogPath, "utf8");
  const changelogIssues = releaseChangelogIssues(changelog, {
    version: pkg.version,
    exportKeys: publicExportKeys,
  });
  if (changelogIssues.length > 0) {
    for (const issue of changelogIssues) {
      console.error(issue);
    }
    process.exit(1);
  }

  const section = extractChangelogSection(changelog, pkg.version);
  if (!section) {
    fail(
      `CHANGELOG.md must include a non-empty section for version ${pkg.version}`,
    );
  }

  return { pkg, changelog, section };
}

async function check() {
  const { pkg } = await loadValidatedPackageAndChangelog();
  const plan = buildDryRunPlan(pkg);
  await mkdir(outDir, { recursive: true });
  await writeFile(artifactPath, `${JSON.stringify(plan, null, 2)}\n`);
  console.log(`tag plan ${plan.tag}`);
  console.log(`git tag plan ${plan.git_tag}`);
  console.log(`publish ${plan.publish}`);
  console.log(`${relative(artifactPath)} written`);
  console.log(`${relative(packagePath)} release dry-run passed`);
}

/**
 * Write a publish plan for the main workflow. Sets skip when RELEASE_GIT_TAG_EXISTS=1.
 */
async function preparePublish() {
  const { pkg, section } = await loadValidatedPackageAndChangelog();
  const gitTagExists = process.env.RELEASE_GIT_TAG_EXISTS === "1";
  const skip = shouldSkipPublish({ gitTagExists });
  const plan = {
    ...buildReleasePlan(pkg, { publish: !skip }),
    skip,
    changelog_body: section,
  };
  await mkdir(outDir, { recursive: true });
  await writeFile(publishPlanPath, `${JSON.stringify(plan, null, 2)}\n`);
  console.log(`tag plan ${plan.tag}`);
  console.log(`git tag plan ${plan.git_tag}`);
  console.log(`publish ${plan.publish}`);
  console.log(`skip ${plan.skip}`);
  console.log(`${relative(publishPlanPath)} written`);
  if (skip) {
    console.log(`version ${pkg.version} already tagged; publish skipped`);
  }
}

const entry = process.argv[1];
const invoked =
  typeof entry === "string" &&
  (path.resolve(entry) === fileURLToPath(import.meta.url) ||
    pathToFileURL(path.resolve(entry)).href === import.meta.url);

if (invoked) {
  const command = process.argv[2];
  if (command === "check") {
    check().catch((error) => {
      console.error(error);
      process.exit(1);
    });
  } else if (command === "prepare-publish") {
    preparePublish().catch((error) => {
      console.error(error);
      process.exit(1);
    });
  } else {
    console.error("usage: node scripts/release.mjs check|prepare-publish");
    process.exit(2);
  }
}
