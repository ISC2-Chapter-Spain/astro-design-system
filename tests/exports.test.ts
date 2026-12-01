import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";
import {
  forbiddenExportKeys,
  publicExportIssues,
  publicExportKeys,
} from "../scripts/exports.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packagePath = path.join(root, "packages/ui/package.json");

async function readPackage() {
  return JSON.parse(await readFile(packagePath, "utf8"));
}

test("the public export keys are the component entry and the two CSS entries", () => {
  expect(publicExportKeys).toEqual([".", "./styles.css", "./theme.css"]);
});

test("primitive token paths are not public export keys", () => {
  expect(forbiddenExportKeys).toEqual(
    expect.arrayContaining([
      "./tokens",
      "./primitive",
      "./src/tokens",
      "./dist/tokens.json",
    ]),
  );
});

test("the package exports map matches the public contract and files exist", async () => {
  const pkg = await readPackage();
  const issues = await publicExportIssues(pkg, {
    packageRoot: path.join(root, "packages/ui"),
  });
  expect(issues).toEqual([]);
  for (const key of publicExportKeys) {
    expect(pkg.exports).toHaveProperty(key);
  }
  for (const key of forbiddenExportKeys) {
    expect(pkg.exports).not.toHaveProperty(key);
  }
  await access(path.join(root, "packages/ui/src/index.ts"));
  await access(path.join(root, "packages/ui/src/styles/globals.css"));
  await access(path.join(root, "packages/ui/dist/tokens.theme.css"));
});

test("an undocumented export key fails the contract", async () => {
  const pkg = await readPackage();
  const broken = {
    ...pkg,
    exports: {
      ...pkg.exports,
      "./tokens": "./../../tokens/tokens.json",
    },
  };
  const issues = await publicExportIssues(broken, {
    packageRoot: path.join(root, "packages/ui"),
  });
  expect(issues).toContain("unexpected export ./tokens");
});

test("a missing export target fails the contract", async () => {
  const pkg = await readPackage();
  const broken = {
    ...pkg,
    exports: {
      ...pkg.exports,
      "./theme.css": "./dist/missing-theme.css",
    },
  };
  const issues = await publicExportIssues(broken, {
    packageRoot: path.join(root, "packages/ui"),
  });
  expect(issues.some((issue) => issue.includes("missing target"))).toBe(true);
});
