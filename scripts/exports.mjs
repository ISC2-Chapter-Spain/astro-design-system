import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = path.resolve(import.meta.dirname, "..");
const packageRoot = path.join(repoRoot, "packages/ui");
const packagePath = path.join(packageRoot, "package.json");

/** Public subpaths consumers may import. */
export const publicExportKeys = [".", "./styles.css", "./theme.css"];

/**
 * Paths that must never appear on the public exports map.
 * Primitive token JSON stays private under tokens/.
 */
export const forbiddenExportKeys = [
  "./tokens",
  "./primitive",
  "./src/tokens",
  "./dist/tokens.json",
  "./components",
  "./src/components",
];

const expectedTargets = {
  ".": {
    types: "./src/index.ts",
    default: "./src/index.ts",
  },
  "./styles.css": "./src/styles/globals.css",
  "./theme.css": "./dist/tokens.theme.css",
};

function fail(message) {
  console.error(message);
  process.exit(1);
}

function relative(file) {
  return path.relative(repoRoot, file);
}

function exportTarget(entry) {
  if (typeof entry === "string") {
    return entry;
  }
  if (entry && typeof entry === "object") {
    return entry.default ?? entry.import ?? entry.require ?? entry.types;
  }
  return null;
}

async function fileExists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate the @isc2-chapter-spain/ui public exports map.
 * Returns human-readable issues. An empty array means the contract holds.
 */
export async function publicExportIssues(
  pkg,
  { packageRoot: root = packageRoot } = {},
) {
  const issues = [];
  const exportsMap = pkg.exports;
  if (
    !exportsMap ||
    typeof exportsMap !== "object" ||
    Array.isArray(exportsMap)
  ) {
    return ["exports map is missing"];
  }

  const keys = Object.keys(exportsMap).sort();
  const expected = [...publicExportKeys].sort();
  if (keys.join("\0") !== expected.join("\0")) {
    for (const key of keys) {
      if (!publicExportKeys.includes(key)) {
        issues.push(`unexpected export ${key}`);
      }
    }
    for (const key of publicExportKeys) {
      if (!keys.includes(key)) {
        issues.push(`missing export ${key}`);
      }
    }
  }

  for (const key of forbiddenExportKeys) {
    if (Object.hasOwn(exportsMap, key)) {
      issues.push(`unexpected export ${key}`);
    }
  }

  const rootExport = exportsMap["."];
  if (rootExport && typeof rootExport === "object") {
    if (rootExport.types !== expectedTargets["."].types) {
      issues.push(`"." types must be ${expectedTargets["."].types}`);
    }
    if (rootExport.default !== expectedTargets["."].default) {
      issues.push(`"." default must be ${expectedTargets["."].default}`);
    }
  } else if (rootExport !== expectedTargets["."].default) {
    issues.push(
      `"." must expose types and default to ${expectedTargets["."].default}`,
    );
  }

  for (const key of publicExportKeys) {
    const entry = exportsMap[key];
    if (entry == null) {
      continue;
    }
    const expected =
      typeof expectedTargets[key] === "string"
        ? expectedTargets[key]
        : expectedTargets[key].default;
    const target = exportTarget(entry);
    if (!target) {
      issues.push(`${key} is missing a resolvable target`);
      continue;
    }
    if (key !== "." && target !== expected) {
      issues.push(`${key} must point to ${expected}`);
    }
    const absolute = path.resolve(root, target);
    if (!(await fileExists(absolute))) {
      issues.push(`missing target for ${key}: ${target}`);
    }
  }

  const files = pkg.files;
  if (!Array.isArray(files)) {
    issues.push("files allowlist is missing");
  } else {
    if (!files.includes("src") && !files.includes("src/**")) {
      issues.push('files must include "src"');
    }
    if (!files.includes("dist") && !files.includes("dist/**")) {
      issues.push('files must include "dist" for theme.css');
    }
  }

  return issues;
}

async function check() {
  let pkg;
  try {
    pkg = JSON.parse(await readFile(packagePath, "utf8"));
  } catch {
    fail(`${relative(packagePath)} is missing`);
  }
  if (pkg.name !== "@isc2-chapter-spain/ui") {
    fail(`${relative(packagePath)} name must be @isc2-chapter-spain/ui`);
  }
  const issues = await publicExportIssues(pkg, { packageRoot });
  if (issues.length > 0) {
    for (const issue of issues) {
      console.error(issue);
    }
    process.exit(1);
  }
  for (const key of publicExportKeys) {
    console.log(`export ${key} ok`);
  }
  console.log(`${relative(packagePath)} public exports contract passed`);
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
  } else {
    console.error("usage: node scripts/exports.mjs check");
    process.exit(2);
  }
}
