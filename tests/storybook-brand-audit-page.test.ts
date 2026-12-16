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

function tableShapes(source: string): string[] {
  const tables: string[][] = [];
  let current: string[] | null = null;
  for (const line of source.split("\n")) {
    if (line.startsWith("|")) {
      current ??= [];
      current.push(line);
    } else if (current) {
      tables.push(current);
      current = null;
    }
  }
  if (current) tables.push(current);
  return tables.map(
    (table) =>
      `${table[0].replace(/\s+/g, " ").trim()} :: ${table.length - 2} rows`,
  );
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

  it("records the decided type family in both the audit and the page", () => {
    expect(canonical).toContain("Open Sans with Arial fallback");
    expect(page).toContain("Open Sans with Arial fallback");
  });

  it("keeps every sourced hex value the audit records", () => {
    const pageHexes = new Set(hexValues(page));
    const missing = hexValues(canonical).filter((hex) => !pageHexes.has(hex));
    expect(missing).toEqual([]);
  });

  it("renders every hex literal through the Hex component", () => {
    expect(page).toContain('import { Hex } from "./components/Hex"');
    expect(page).not.toMatch(/`#[0-9a-fA-F]{6}`/);
    const withoutComponent = page.replace(
      /<Hex value="#[0-9a-fA-F]{6}" \/>/g,
      "",
    );
    expect(withoutComponent.match(/#[0-9a-fA-F]{6}\b/g) ?? []).toEqual([]);
  });

  it("keeps every table row of the audit in order", () => {
    expect(tableShapes(page)).toEqual(tableShapes(canonical));
  });

  it("names the canonical file and the sign-off status", () => {
    expect(page).toContain("docs/brand-audit.md");
    expect(page).toMatch(/issues\/93/);
    expect(page).toMatch(/not signed off/i);
  });

  it("keeps the sourced links the audit cites", () => {
    expect(page).toContain(
      "https://www.isc2.org/-/media/Project/ISC2/Main/Media/policies/ISC2-Brand-Guidelines_v7_82023.pdf",
    );
    expect(page).toContain("https://www.isc2.org/");
    expect(page).toContain("https://www.isc2chapter-spain.com");
    expect(page).toContain("/newsletter/2024/numero-4");
  });

  it("compiles docs MDX with GFM so the audit tables render", () => {
    expect(mainSource).toContain('from "remark-gfm"');
    expect(mainSource).toContain("remarkPlugins: [remarkGfm]");
  });

  it("keeps remark-gfm a root dev dependency of a private package", () => {
    const root = JSON.parse(readFileSync("package.json", "utf8"));
    expect(root.devDependencies?.["remark-gfm"]).toBeDefined();
    expect(root.dependencies?.["remark-gfm"]).toBeUndefined();
    expect(root.private).toBe(true);
    const ui = readFileSync("packages/ui/package.json", "utf8");
    expect(ui).not.toContain("remark-gfm");
  });
});
