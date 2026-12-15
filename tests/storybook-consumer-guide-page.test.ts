import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const canonical = readFileSync("docs/consumer.md", "utf8");
const pagePath = "docs/consumer-guide.mdx";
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

function fencedBlocks(source: string): string[] {
  return source.match(/^```[a-z]*\n[\s\S]*?^```$/gm) ?? [];
}

describe("consumer guide docs page", () => {
  it("exists and titles itself under the documentation group", () => {
    expect(page).toMatch(/<Meta\s+title="Documentation\/Consumer guide"/);
  });

  it("keeps every section of the canonical guide", () => {
    const pageHeadings = new Set(headings(page));
    const missing = headings(canonical).filter(
      (heading) => !pageHeadings.has(heading),
    );
    expect(missing).toEqual([]);
  });

  it("keeps every sourced hex value the guide records", () => {
    const pageHexes = new Set(hexValues(page));
    const missing = hexValues(canonical).filter((hex) => !pageHexes.has(hex));
    expect(missing).toEqual([]);
  });

  it("renders the hex literal through the Hex component", () => {
    expect(page).toContain('import { Hex } from "./components/Hex"');
    expect(page).toContain('<Hex value="#3f8e44" />');
    expect(page).not.toMatch(/`#[0-9a-fA-F]{6}`/);
    const withoutComponent = page.replace(
      /<Hex value="#[0-9a-fA-F]{6}" \/>/g,
      "",
    );
    expect(withoutComponent.match(/#[0-9a-fA-F]{6}\b/g) ?? []).toEqual([]);
  });

  it("keeps the copy-safe command and CSS fences", () => {
    const fences = fencedBlocks(page);
    expect(
      fences.some((fence) => fence.includes("pnpm add @isc2-chapter-spain/ui")),
    ).toBe(true);
    expect(
      fences.some((fence) =>
        fence.includes('@import "@isc2-chapter-spain/ui/theme.css"'),
      ),
    ).toBe(true);
    expect(
      fences.some((fence) => fence.includes("@isc2-chapter-spain:registry=")),
    ).toBe(true);
    expect(fences.some((fence) => fence.includes("<SiteHeader"))).toBe(true);
  });

  it("keeps the token an environment placeholder and ships no secret", () => {
    const placeholder = ["$", "{NODE_AUTH_TOKEN}"].join("");
    expect(page).toContain(placeholder);
    const secrets = [
      /ghp_[A-Za-z0-9]{20,}/,
      /github_pat_[A-Za-z0-9_]{20,}/,
      /npm_[A-Za-z0-9]{30,}/,
      /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
      /(?:token|password|secret)\s*[:=]\s*["']?[A-Za-z0-9]{16,}/i,
    ];
    const found = secrets.filter((pattern) => pattern.test(page)).map(String);
    expect(found).toEqual([]);
  });

  it("names the canonical file, the private package, and the copy owner", () => {
    expect(page).toContain("docs/consumer.md");
    expect(page).toMatch(/org-private/i);
    expect(page).toMatch(/chapter site/i);
    expect(page).toMatch(
      /does not choose the language|passes es\/en copy|supplies every user-visible string/i,
    );
  });

  it("carries tables so the GFM pipeline has something to render", () => {
    expect(page.match(/^\| --- \|/gm)?.length ?? 0).toBeGreaterThanOrEqual(3);
  });
});
