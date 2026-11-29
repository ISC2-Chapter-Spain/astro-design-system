import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "..");
const fixtureDir = path.join(repoRoot, "emails/fixtures");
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
  /unclosed |expected |script is not allowed|smtp is not allowed|form is not allowed|missing presentation table/;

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
export function emailFixtureIssue(html) {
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
  return null;
}

async function check() {
  const entries = await readdir(fixtureDir);
  const files = entries.filter((name) => name.endsWith(".html")).sort();
  const valid = files.filter((name) => !name.startsWith("broken-"));
  const broken = files.filter((name) => name.startsWith("broken-"));
  if (valid.length === 0 || broken.length === 0) {
    fail("emails/fixtures needs one valid HTML file and one broken- HTML file");
  }
  for (const name of valid) {
    const file = path.join(fixtureDir, name);
    const issue = emailFixtureIssue(await readFile(file, "utf8"));
    if (issue) {
      fail(`${relative(file)} failed: ${issue}`);
    }
    console.log(`${relative(file)} passed`);
  }
  for (const name of broken) {
    const file = path.join(fixtureDir, name);
    const issue = emailFixtureIssue(await readFile(file, "utf8"));
    if (!issue) {
      fail(`${relative(file)} was accepted`);
    }
    if (!rejection.test(issue)) {
      fail(`${relative(file)} was rejected for an unexpected reason: ${issue}`);
    }
    console.log(`${relative(file)} rejected: ${issue}`);
  }
}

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
