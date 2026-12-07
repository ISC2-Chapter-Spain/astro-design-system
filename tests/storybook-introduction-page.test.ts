import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readme = readFileSync("README.md", "utf8");
const previewSource = readFileSync(".storybook/preview.ts", "utf8");
const pagePath = "docs/introduction.mdx";
const page = existsSync(pagePath) ? readFileSync(pagePath, "utf8") : "";

function shellCommands(source: string): string[] {
  const fences = source.match(/^```bash\n[\s\S]*?^```$/gm) ?? [];
  return fences
    .flatMap((fence) =>
      fence
        .replace(/^```bash\n/, "")
        .replace(/\n```$/, "")
        .split("\n"),
    )
    .map((command) => command.trim())
    .filter((command) => command.length > 0 && !command.startsWith("#"));
}

function arrayAt(source: string, from: number): string {
  const start = source.indexOf("[", from);
  let depth = 0;
  for (let i = start; i < source.length; i += 1) {
    if (source[i] === "[") depth += 1;
    else if (source[i] === "]") {
      depth -= 1;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  throw new Error("unbalanced array in source");
}

describe("introduction docs page", () => {
  it("exists and titles itself under the documentation group", () => {
    expect(page).toMatch(/<Meta\s+title="Documentation\/Introduction"/);
  });

  it("explains what the package is and how to open both running surfaces", () => {
    expect(page).toMatch(/private design system/i);
    expect(page).toContain("localhost:6006");
    expect(page).toContain("localhost:4321/ds");
    expect(page).toMatch(/ISC2 Chapter Spain/);
  });

  it("derives its commands from the README instead of inventing a third copy", () => {
    const commands = shellCommands(page);
    expect(commands.length).toBeGreaterThanOrEqual(3);
    const missing = commands.filter((command) => !readme.includes(command));
    expect(missing).toEqual([]);
  });

  it("only names demo routes the README documents", () => {
    const routes = new Set(page.match(/\/ds[a-z/-]*/g) ?? []);
    expect(routes.size).toBeGreaterThan(0);
    const missing = [...routes].filter((route) => !readme.includes(route));
    expect(missing).toEqual([]);
  });

  it("sends the reader onward to the consumer guide and the stories", () => {
    expect(page).toContain("documentation-consumer-guide--docs");
    expect(page).toMatch(/atoms\/|organisms\//);
  });

  it("states where it comes from, so the copy has one owner", () => {
    expect(page).toMatch(/README\.md/);
    expect(page).toMatch(/canonical/i);
  });

  it("sits first among the documentation pages", () => {
    const sortAt = previewSource.indexOf("storySort");
    expect(sortAt).toBeGreaterThan(-1);
    expect(
      JSON.parse(
        arrayAt(previewSource, sortAt).replaceAll(/,\s*([\]}])/g, "$1"),
      ),
    ).toEqual([
      "Documentation",
      ["Introduction", "Consumer guide", "Brand audit", "Storybook pages"],
    ]);
  });

  it("adds no other sidebar option, so no story outside Documentation reorders", () => {
    const optionsAt = previewSource.indexOf("options:");
    expect(optionsAt).toBeGreaterThan(-1);
    const block = previewSource.slice(
      optionsAt,
      optionsAt + previewSource.slice(optionsAt).indexOf("storySort"),
    );
    expect(block.match(/^\s+([a-zA-Z]+):/gm) ?? []).toEqual([]);
  });

  it("carries no credential", () => {
    const secrets = [
      /ghp_[A-Za-z0-9]{20,}/,
      /github_pat_[A-Za-z0-9_]{20,}/,
      /npm_[A-Za-z0-9]{30,}/,
      /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    ];
    expect(secrets.filter((pattern) => pattern.test(page)).map(String)).toEqual(
      [],
    );
  });
});
