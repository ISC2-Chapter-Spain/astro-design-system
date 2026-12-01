import { access, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = path.resolve(import.meta.dirname, "..");
const fixtureDir = path.join(repoRoot, "pdf/fixtures");
const outDir = path.join(repoRoot, "pdf/out");
const artifactPath = path.join(outDir, "sample-document.html");
const storyPath = path.join(
  repoRoot,
  "packages/ui/src/components/templates/pdf-document-shell/PdfDocumentShell.stories.tsx",
);
const rejection =
  /missing pdf-document-shell|missing @media print|print vendor is not allowed|print api key is not allowed|unclosed /;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function relative(file) {
  return path.relative(repoRoot, file);
}

/**
 * Lint one print-CSS PDF fixture.
 * The check reads HTML and the Storybook story path only. It does not call a print vendor.
 */
export function pdfFixtureIssue(html) {
  const source = html.replace(/<!--[\s\S]*?-->/g, "");
  const lower = source.toLowerCase();
  if (
    lower.includes("docraptor") ||
    lower.includes("printnode") ||
    lower.includes("api.princexml") ||
    lower.includes("princexml.com/api")
  ) {
    return "print vendor is not allowed";
  }
  if (
    lower.includes("print_api_key") ||
    lower.includes("x-docraptor") ||
    lower.includes("docraptor-content")
  ) {
    return "print api key is not allowed";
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
  if (!/data-slot\s*=\s*["']pdf-document-shell["']/i.test(source)) {
    return "missing pdf-document-shell";
  }
  if (!/@media\s+print\b/i.test(source)) {
    return "missing @media print";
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
  if (!story.includes('title: "templates/PdfDocumentShell"')) {
    fail(`${relative(storyPath)} is missing the PdfDocumentShell story title`);
  }
  console.log(`${relative(storyPath)} present`);
}

async function writeArtifact(html) {
  await mkdir(outDir, { recursive: true });
  await writeFile(artifactPath, html);
  console.log(`${relative(artifactPath)} written`);
}

async function check() {
  await checkStory();
  let entries;
  try {
    entries = await readdir(fixtureDir);
  } catch {
    fail("pdf/fixtures is missing");
  }
  const files = entries.filter((name) => name.endsWith(".html")).sort();
  const valid = files.filter((name) => !name.startsWith("broken-"));
  const broken = files.filter((name) => name.startsWith("broken-"));
  if (valid.length === 0 || broken.length === 0) {
    fail("pdf/fixtures needs one valid HTML file and one broken- HTML file");
  }
  let sampleHtml = null;
  for (const name of valid) {
    const file = path.join(fixtureDir, name);
    const html = await readFile(file, "utf8");
    const issue = pdfFixtureIssue(html);
    if (issue) {
      fail(`${relative(file)} failed: ${issue}`);
    }
    console.log(`${relative(file)} passed`);
    if (name === "valid-document.html") {
      sampleHtml = html;
    }
  }
  for (const name of broken) {
    const file = path.join(fixtureDir, name);
    const issue = pdfFixtureIssue(await readFile(file, "utf8"));
    if (!issue) {
      fail(`${relative(file)} was accepted`);
    }
    if (!rejection.test(issue)) {
      fail(`${relative(file)} was rejected for an unexpected reason: ${issue}`);
    }
    console.log(`${relative(file)} rejected: ${issue}`);
  }
  if (!sampleHtml) {
    fail(
      "pdf/fixtures/valid-document.html is required for the sample artifact",
    );
  }
  await writeArtifact(sampleHtml);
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
    console.error("usage: node scripts/pdf.mjs check");
    process.exit(2);
  }
}
