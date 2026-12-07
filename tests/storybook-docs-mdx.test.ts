import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const mainSource = readFileSync(".storybook/main.ts", "utf8");
const readme = readFileSync("README.md", "utf8");
const docsEntries = readdirSync("docs", { recursive: true, encoding: "utf8" });
const mdxFiles = docsEntries.filter((entry) => entry.endsWith(".mdx"));

describe("storybook docs-only pages", () => {
  it("discovers MDX documentation pages outside the component stories", () => {
    expect(mainSource).toContain('"../docs/**/*.mdx"');
    expect(mainSource).toContain(
      '"../packages/ui/src/**/*.stories.@(ts|tsx|mdx)"',
    );
  });

  it("ships at least one docs page that titles itself for the sidebar", () => {
    expect(mdxFiles.length).toBeGreaterThan(0);
    for (const file of mdxFiles) {
      const source = readFileSync(`docs/${file}`, "utf8");
      expect(source, `${file} needs a Meta block`).toMatch(
        /<Meta\s+title="[^"]+"/,
      );
    }
  });

  it("states the source-of-truth convention in the README", () => {
    expect(readme).toContain("../docs/**/*.mdx");
    expect(readme).toMatch(/source of truth/i);
  });
});
