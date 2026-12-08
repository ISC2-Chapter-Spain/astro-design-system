import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = path.resolve(import.meta.dirname, "..");
const packagePath = path.join(repoRoot, "package.json");
const nvmrcPath = path.join(repoRoot, ".nvmrc");

/** Remedy a failing decision names. */
export const nodeRemedy = "nvm install && nvm use";

function versionParts(version) {
  return String(version)
    .trim()
    .replace(/^v/, "")
    .split(".")
    .map((part) => Number.parseInt(part, 10) || 0);
}

function compareVersions(left, right) {
  const leftParts = versionParts(left);
  const rightParts = versionParts(right);
  const length = Math.max(leftParts.length, rightParts.length);
  for (let index = 0; index < length; index += 1) {
    const leftPart = leftParts[index] ?? 0;
    const rightPart = rightParts[index] ?? 0;
    if (leftPart !== rightPart) {
      return leftPart < rightPart ? -1 : 1;
    }
  }
  return 0;
}

/**
 * Decide what the running Node means for this repository.
 *
 * `current` is the running version ("22.23.2"), `floor` the minimum taken from
 * `engines.node` ("22.23.4"), and `pin` the value in `.nvmrc` ("24", or a full
 * version). Returns the exit code to use and the text to print. An empty
 * message means the run continues silently.
 */
export function nodeSupportDecision({ current, floor, pin }) {
  const version = String(current).trim().replace(/^v/, "");
  if (compareVersions(version, floor) < 0) {
    return {
      exitCode: 1,
      message: [
        `Node v${version} is below the engines.node floor of >=${floor}.`,
        `The .nvmrc pin is ${pin}, which dev and CI run.`,
        `Fix: ${nodeRemedy}`,
      ].join("\n"),
    };
  }
  if (version !== pin && !version.startsWith(`${pin}.`)) {
    return {
      exitCode: 1,
      message: [
        `Node v${version} does not match the .nvmrc pin of ${pin}, which dev and CI run.`,
        `The engines.node floor is >=${floor}.`,
        `Fix: ${nodeRemedy}`,
      ].join("\n"),
    };
  }
  return { exitCode: 0, message: "" };
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function enginesFloor() {
  const pkg = JSON.parse(readFileSync(packagePath, "utf8"));
  const declared = pkg.engines?.node;
  const match =
    typeof declared === "string" ? /(\d+\.\d+\.\d+)/.exec(declared) : null;
  if (!match) {
    fail("package.json must declare engines.node as a minimum version");
  }
  return match[1];
}

function nvmrcPin() {
  const pin = readFileSync(nvmrcPath, "utf8").trim();
  if (pin === "") {
    fail(".nvmrc must pin a Node version");
  }
  return pin;
}

function main() {
  const decision = nodeSupportDecision({
    current: process.versions.node,
    floor: enginesFloor(),
    pin: nvmrcPin(),
  });
  if (decision.message) {
    console.error(decision.message);
  }
  process.exit(decision.exitCode);
}

const entry = process.argv[1];
const invoked =
  typeof entry === "string" &&
  (path.resolve(entry) === fileURLToPath(import.meta.url) ||
    pathToFileURL(path.resolve(entry)).href === import.meta.url);

if (invoked) {
  main();
}
