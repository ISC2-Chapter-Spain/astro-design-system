import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readme = readFileSync("README.md", "utf8");
const previewSource = readFileSync(".storybook/preview.ts", "utf8");
const mainSource = readFileSync(".storybook/main.ts", "utf8");
const validator = readFileSync("scripts/email.mjs", "utf8");
const pagePath = "docs/email-tokens.mdx";
const page = existsSync(pagePath) ? readFileSync(pagePath, "utf8") : "";

type Entry = { property: string; value: string; source: string };
type Subset = {
  color: Record<string, Entry>;
  font: Record<string, Entry>;
  spacing: Record<string, Entry>;
  radius: Record<string, Entry>;
  unsupported: string[];
  unresolved: { primary: { mapped: string; alternate: string; issue: number } };
};
const subset = JSON.parse(readFileSync("emails/subset.json", "utf8")) as Subset;

const scripts = Object.keys(
  (
    JSON.parse(readFileSync("package.json", "utf8")) as {
      scripts: Record<string, string>;
    }
  ).scripts,
);

const entries: Entry[] = [
  ...Object.values(subset.color),
  ...Object.values(subset.font),
  ...Object.values(subset.spacing),
  ...Object.values(subset.radius),
];
const subsetHexes = new Set(
  [
    ...Object.values(subset.color).map((entry) => entry.value),
    subset.unresolved.primary.mapped,
    subset.unresolved.primary.alternate,
  ].map((hex) => hex.toLowerCase()),
);
const subsetSources = new Set(entries.map((entry) => entry.source));
const subsetSpacing = new Set(
  Object.values(subset.spacing).map((entry) => entry.value),
);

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

describe("email tokens docs page", () => {
  it("exists and titles itself under the documentation group", () => {
    expect(page).toMatch(/<Meta\s+title="Documentation\/Email tokens"/);
  });

  it("is picked up by the docs glob only, never by the component stories glob", () => {
    const globs = mainSource.match(/"\.\.\/[^"]+"/g) ?? [];
    expect(globs.filter((glob) => glob.includes("/docs/"))).toEqual([
      '"../docs/**/*.mdx"',
    ]);
  });

  it("derives its commands from the scripts that actually exist", () => {
    const commands = shellCommands(page);
    expect(commands.length).toBeGreaterThanOrEqual(1);
    const unknown = commands.filter((command) => {
      const name = command.match(/^pnpm ([\w:-]+)$/)?.[1];
      return name === undefined || !scripts.includes(name);
    });
    expect(unknown).toEqual([]);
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

  it("quotes no color or size outside the inline subset", () => {
    const hexes = new Set(
      (page.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((hex) => hex.toLowerCase()),
    );
    expect(hexes.size).toBeGreaterThan(2);
    expect([...hexes].filter((hex) => !subsetHexes.has(hex))).toEqual([]);

    const sizes = new Set(page.match(/\b\d+px\b/g) ?? []);
    expect(sizes.size).toBeGreaterThan(1);
    expect([...sizes].filter((size) => !subsetSpacing.has(size))).toEqual([]);
  });

  it("maps every value back to a source the subset already records", () => {
    const sources = new Set(
      page.match(/(?:semantic|primitive)\.[a-z0-9.-]+/g) ?? [],
    );
    expect(sources.size).toBeGreaterThan(2);
    expect([...sources].filter((source) => !subsetSources.has(source))).toEqual(
      [],
    );
  });

  it("reproduces the subset table row for row", () => {
    const section = page.slice(page.indexOf("## The inline subset"));
    const body = section.slice(0, section.indexOf("\n## ", 3));
    const rows = [
      ...body.matchAll(
        /^\| `([^`]+)`\s+\|\s+`([^`]+)`\s+\|\s+(?:`([^`]+)`|<Hex value="([^"]+)" \/>)\s+\|\s+`([^`]+)`\s+\|$/gm,
      ),
    ].map((row) => [row[1], row[2], row[3] ?? row[4], row[5]]);
    const expected = [
      ...Object.entries(subset.color).map(([name, entry]) => [
        name,
        entry.property,
        entry.value,
        entry.source,
      ]),
      ...Object.entries(subset.font).map(([name, entry]) => [
        `font.${name}`,
        entry.property,
        entry.value,
        entry.source,
      ]),
      ...Object.entries(subset.spacing).map(([name, entry]) => [
        `spacing.${name}`,
        "padding and margin",
        entry.value,
        entry.source,
      ]),
      ...Object.entries(subset.radius).map(([name, entry]) => [
        `radius.${name}`,
        entry.property,
        entry.value,
        entry.source,
      ]),
    ];
    expect(rows).toEqual(expected);
  });

  it("names every unsupported construct the subset declares", () => {
    const declared = subset.unsupported;
    expect(declared.length).toBe(3);
    const missing = declared.filter((entry) => !page.includes(entry));
    expect(missing).toEqual([]);
    // No construct the validator does not reject may appear as a call.
    const calls = [...page.matchAll(/`([a-z-]+)\(`/g)].map((m) => m[1]);
    expect(calls.length).toBe(2);
    expect(calls.filter((call) => !declared.includes(`${call}(`))).toEqual([]);
  });

  it("quotes the validator's own rejection messages", () => {
    const messages = page.match(/"[a-z][a-z -]*(?:is not allowed)"/g) ?? [];
    expect(messages.length).toBeGreaterThanOrEqual(3);
    const missing = messages.filter(
      (message) => !validator.includes(message.replaceAll('"', "")),
    );
    expect(missing).toEqual([]);
  });

  it("sends the reader to the email stories that actually exist", () => {
    const stories = new Set(
      page.match(/`(?:atoms|molecules|organisms|templates)\/Email\w+`/g) ?? [],
    );
    expect(stories.size).toBeGreaterThanOrEqual(3);
    const missing = [...stories].filter(
      (story) => !readme.includes(story.replace("`", "").replace("`", "")),
    );
    expect(missing).toEqual([]);
  });

  it("keeps every contrast ratio the README already established", () => {
    const ratios = new Set(page.match(/\d\.\d\d:1/g) ?? []);
    expect(ratios.size).toBeGreaterThan(0);
    expect([...ratios].filter((ratio) => !readme.includes(ratio))).toEqual([]);
  });

  it("needs no shared sidebar config, because unlisted pages follow the listed ones", () => {
    const sortAt = previewSource.indexOf("storySort");
    expect(sortAt).toBeGreaterThan(-1);
    expect(previewSource).toContain('"Storybook pages"');
    expect(previewSource).not.toContain('"Email tokens"');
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
