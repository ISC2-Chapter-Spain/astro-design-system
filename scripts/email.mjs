import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = path.resolve(import.meta.dirname, "..");
const fixtureDir = path.join(repoRoot, "emails/fixtures");
const subsetPath = path.join(repoRoot, "emails/subset.json");
const balancedTags = new Set([
  "table",
  "tbody",
  "thead",
  "tfoot",
  "tr",
  "td",
  "th",
]);
const rejection =
  /unclosed |expected |script is not allowed|smtp is not allowed|form is not allowed|missing presentation table|box-shadow is not allowed|custom property is not allowed|calc is not allowed|color is outside the email subset|font is outside the email subset/;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function relative(file) {
  return path.relative(repoRoot, file);
}

/**
 * Lint one newsletter fixture.
 * The check reads HTML only. It does not send mail and it has no credentials.
 */
export function emailFixtureIssue(html, subset) {
  const source = html.replace(/<!--[\s\S]*?-->/g, "");
  const lower = source.toLowerCase();
  if (lower.includes("<script")) {
    return "script is not allowed";
  }
  if (lower.includes("smtp:")) {
    return "smtp is not allowed";
  }
  if (lower.includes("<form")) {
    return "form is not allowed";
  }
  if (lower.includes("box-shadow")) {
    return "box-shadow is not allowed";
  }
  if (lower.includes("var(")) {
    return "custom property is not allowed";
  }
  if (lower.includes("calc(")) {
    return "calc is not allowed";
  }
  const stack = [];
  let presentation = false;
  for (const match of source.matchAll(/<\/?([a-zA-Z][\w:-]*)\b[^>]*>/g)) {
    const raw = match[0];
    const name = match[1].toLowerCase();
    if (!balancedTags.has(name)) {
      continue;
    }
    const closing = raw.startsWith("</");
    if (
      !closing &&
      name === "table" &&
      /role\s*=\s*["']presentation["']/i.test(raw)
    ) {
      presentation = true;
    }
    if (raw.endsWith("/>")) {
      continue;
    }
    if (closing) {
      const open = stack.pop();
      if (open !== name) {
        return `expected </${open ?? "end"}>, found </${name}>`;
      }
      continue;
    }
    stack.push(name);
  }
  if (stack.length > 0) {
    return `unclosed ${stack.at(-1)}`;
  }
  if (!presentation) {
    return "missing presentation table";
  }
  if (!subset) {
    return null;
  }
  const allowed = new Set(
    Object.values(subset.color).map((entry) => entry.value.toLowerCase()),
  );
  for (const color of source.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []) {
    if (!allowed.has(color.toLowerCase())) {
      return "color is outside the email subset";
    }
  }
  for (const match of source.matchAll(/font-family\s*:\s*([^;}"]+)/gi)) {
    if (match[1].trim() !== subset.font.family.value) {
      return "font is outside the email subset";
    }
  }
  return null;
}

async function check() {
  const subset = JSON.parse(await readFile(subsetPath, "utf8"));
  const entries = await readdir(fixtureDir);
  const files = entries.filter((name) => name.endsWith(".html")).sort();
  const valid = files.filter((name) => !name.startsWith("broken-"));
  const broken = files.filter((name) => name.startsWith("broken-"));
  if (valid.length === 0 || broken.length === 0) {
    fail("emails/fixtures needs one valid HTML file and one broken- HTML file");
  }
  for (const name of valid) {
    const file = path.join(fixtureDir, name);
    const issue = emailFixtureIssue(await readFile(file, "utf8"), subset);
    if (issue) {
      fail(`${relative(file)} failed: ${issue}`);
    }
    console.log(`${relative(file)} passed`);
  }
  for (const name of broken) {
    const file = path.join(fixtureDir, name);
    const issue = emailFixtureIssue(await readFile(file, "utf8"), subset);
    if (!issue) {
      fail(`${relative(file)} was accepted`);
    }
    if (!rejection.test(issue)) {
      fail(`${relative(file)} was rejected for an unexpected reason: ${issue}`);
    }
    console.log(`${relative(file)} rejected: ${issue}`);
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
  } else {
    console.error("usage: node scripts/email.mjs check");
    process.exit(2);
  }
}
