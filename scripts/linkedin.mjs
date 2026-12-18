import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = path.resolve(import.meta.dirname, "..");
const fixtureDir = path.join(repoRoot, "linkedin/fixtures");
const storyPath = path.join(
  repoRoot,
  "packages/ui/src/components/organisms/linkedin-post-single-image/LinkedInPostSingleImage.stories.tsx",
);
const rejection =
  /missing linked-in-post-shell|oauth is not allowed|linkedin api is not allowed|access_token is not allowed|client_secret is not allowed|bearer token is not allowed|unclosed /;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function relative(file) {
  return path.relative(repoRoot, file);
}

/**
 * Lint one LinkedIn post fixture.
 * The check reads HTML and the Storybook story path only. It does not call LinkedIn APIs.
 */
export function linkedInFixtureIssue(html) {
  const source = html.replace(/<!--[\s\S]*?-->/g, "");
  const lower = source.toLowerCase();
  if (lower.includes("oauth")) {
    return "oauth is not allowed";
  }
  if (lower.includes("api.linkedin.com") || lower.includes("linkedinapi")) {
    return "linkedin api is not allowed";
  }
  if (lower.includes("access_token")) {
    return "access_token is not allowed";
  }
  if (lower.includes("client_secret")) {
    return "client_secret is not allowed";
  }
  if (/\bbearer\s+[a-z0-9._-]+/i.test(source)) {
    return "bearer token is not allowed";
  }
  const stack = [];
  for (const match of source.matchAll(/<\/?([a-zA-Z][\w:-]*)\b[^>]*>/g)) {
    const raw = match[0];
    const name = match[1].toLowerCase();
    if (raw.endsWith("/>")) {
      continue;
    }
    const closing = raw.startsWith("</");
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
  if (!/data-slot\s*=\s*["']linked-in-post-shell["']/i.test(source)) {
    return "missing linked-in-post-shell";
  }
  return null;
}

async function checkStory() {
  try {
    await access(storyPath);
  } catch {
    fail(`${relative(storyPath)} is missing`);
  }
  const story = await readFile(storyPath, "utf8");
  if (!story.includes('title: "organisms/LinkedInPostSingleImage"')) {
    fail(
      `${relative(storyPath)} is missing the LinkedInPostSingleImage story title`,
    );
  }
  console.log(`${relative(storyPath)} present`);
}

async function check() {
  await checkStory();
  let entries;
  try {
    entries = await readdir(fixtureDir);
  } catch {
    fail("linkedin/fixtures is missing");
  }
  const files = entries.filter((name) => name.endsWith(".html")).sort();
  const valid = files.filter((name) => !name.startsWith("broken-"));
  const broken = files.filter((name) => name.startsWith("broken-"));
  if (valid.length === 0 || broken.length === 0) {
    fail(
      "linkedin/fixtures needs one valid HTML file and one broken- HTML file",
    );
  }
  for (const name of valid) {
    const file = path.join(fixtureDir, name);
    const issue = linkedInFixtureIssue(await readFile(file, "utf8"));
    if (issue) {
      fail(`${relative(file)} failed: ${issue}`);
    }
    console.log(`${relative(file)} passed`);
  }
  for (const name of broken) {
    const file = path.join(fixtureDir, name);
    const issue = linkedInFixtureIssue(await readFile(file, "utf8"));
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
    console.error("usage: node scripts/linkedin.mjs check");
    process.exit(2);
  }
}
