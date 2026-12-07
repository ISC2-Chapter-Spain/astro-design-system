import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const canonical = readFileSync("docs/brand-audit.md", "utf8");
const mainSource = readFileSync(".storybook/main.ts", "utf8");
const pagePath = "docs/brand-audit.mdx";
const page = existsSync(pagePath) ? readFileSync(pagePath, "utf8") : "";

function headings(source: string): string[] {
  return source
    .split("\n")
    .filter((line) => /^#{2,3} /.test(line))
    .map((line) => line.replace(/^#+\s+/, "").trim());
}

function hexValues(source: string): string[] {
  const matches = source.match(/#[0-9a-fA-F]{6}\b/g) ?? [];
  return [...new Set(matches.map((hex) => hex.toLowerCase()))];
}

describe("brand audit docs page", () => {
  it("exists and titles itself under the documentation group", () => {
    expect(page).toMatch(/<Meta\s+title="Documentation\/Brand audit"/);
  });

  it("keeps every section of the canonical audit", () => {
    const canonicalHeadings = new Set(headings(canonical));
    const pageHeadings = new Set(headings(page));
    const missing = [...canonicalHeadings].filter(
      (heading) => !pageHeadings.has(heading),
    );
    expect(missing).toEqual([]);
  });

  it("keeps every sourced hex value the audit records", () => {
    const pageHexes = new Set(hexValues(page));
    const missing = hexValues(canonical).filter((hex) => !pageHexes.has(hex));
    expect(missing).toEqual([]);
  });

  it("names the canonical file and the sign-off status", () => {
    expect(page).toContain("docs/brand-audit.md");
    expect(page).toMatch(/issues\/93/);
    expect(page).toMatch(/not signed off/i);
  });

  it("compiles docs MDX with GFM so the audit tables render", () => {
    expect(mainSource).toContain('from "remark-gfm"');
    expect(mainSource).toContain("remarkPlugins: [remarkGfm]");
  });
});
