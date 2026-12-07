import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readme = readFileSync("README.md", "utf8");
const previewSource = readFileSync(".storybook/preview.ts", "utf8");
const mainSource = readFileSync(".storybook/main.ts", "utf8");
const exportsScript = readFileSync("scripts/exports.mjs", "utf8");
const pagePath = "docs/package-exports.mdx";
const page = existsSync(pagePath) ? readFileSync(pagePath, "utf8") : "";

type PackageJson = {
  name: string;
  exports: Record<string, string | { types?: string; default?: string }>;
  files: string[];
  sideEffects: string[];
};
const pkg = JSON.parse(
  readFileSync("packages/ui/package.json", "utf8"),
) as PackageJson;

const scripts = Object.keys(
  (
    JSON.parse(readFileSync("package.json", "utf8")) as {
      scripts: Record<string, string>;
    }
  ).scripts,
);

function target(entry: string | { types?: string; default?: string }): string {
  return typeof entry === "string"
    ? entry
    : (entry.default ?? entry.types ?? "");
}

const publicTargets = new Map(
  Object.entries(pkg.exports).map(([key, entry]) => [key, target(entry)]),
);

const forbidden = [
  ...(
    exportsScript.match(/forbiddenExportKeys = \[([\s\S]*?)\];/)?.[1] ?? ""
  ).matchAll(/"([^"]+)"/g),
].map((match) => match[1]);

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

describe("package and exports docs page", () => {
  it("exists and titles itself under the documentation group", () => {
    expect(page).toMatch(/<Meta\s+title="Documentation\/Package and exports"/);
  });

  it("is picked up by the docs glob only, never by the component stories glob", () => {
    const globs = mainSource.match(/"\.\.\/[^"]+"/g) ?? [];
    expect(globs.filter((glob) => glob.includes("/docs/"))).toEqual([
      '"../docs/**/*.mdx"',
    ]);
  });

  it("lists exactly the public entrypoints the package publishes", () => {
    const section = page.slice(page.indexOf("## The three public entrypoints"));
    const body = section.slice(0, section.indexOf("\n## ", 3));
    const rows = [
      ...body.matchAll(/^\| `([^`]+)`\s+\|\s+`([^`]+)`\s+\|$/gm),
    ].map((row) => [row[1], row[2]] as const);
    const expected = [...publicTargets].map(([key, value]) => [
      key === "." ? pkg.name : `${pkg.name}${key.slice(1)}`,
      value,
    ]);
    expect(expected.length).toBe(3);
    expect(rows).toEqual(expected);
  });

  it("quotes no specifier outside the map and no non-public primitive path", () => {
    const specifiers = new Set(
      page.match(/`@isc2-chapter-spain\/ui[\w./-]*`/g) ?? [],
    );
    const allowed = new Set(
      [...publicTargets.keys()].map((key) =>
        key === "." ? pkg.name : `${pkg.name}${key.slice(1)}`,
      ),
    );
    expect(
      [...specifiers].filter((specifier) => {
        const bare = specifier.replaceAll("`", "");
        return (
          !allowed.has(bare) && ![...allowed].some((a) => bare === `${a}/`)
        );
      }),
    ).toEqual([]);
  });

  it("names the deep imports the exports gate forbids", () => {
    expect(forbidden.length).toBeGreaterThan(3);
    const named = ["./src/components", "./tokens", "./primitive"].filter(
      (key) => page.includes(`\`${key}\``),
    );
    expect(named.length).toBe(3);
    expect(
      named.filter((key) => !forbidden.some((entry) => entry === key)),
    ).toEqual([]);
  });

  it("describes the files allowlist the package actually ships", () => {
    const missing = pkg.files.filter((entry) => !page.includes(`\`${entry}\``));
    expect(missing).toEqual([]);
    expect(pkg.files).toContain("src");
    expect(pkg.files).toContain("dist");
  });

  it("repeats the side effect claim only as the manifest states it", () => {
    const claim = pkg.sideEffects.join(", ");
    expect(claim).toContain(".css");
    expect(page).toContain(`\`${claim}\``);
  });

  it("derives every script it names from the scripts that actually exist", () => {
    const commands = [
      ...new Set([
        ...shellCommands(page),
        ...[...page.matchAll(/`pnpm ([\w:-]+)[^`]*`/g)].map(
          (match) => `pnpm ${match[1]}`,
        ),
      ]),
    ];
    expect(commands.length).toBeGreaterThanOrEqual(2);
    const unknown = commands.filter((command) => {
      const name = command.match(/^pnpm ([\w:-]+)$/)?.[1];
      return name === undefined || !scripts.includes(name);
    });
    expect(unknown).toEqual([]);
  });

  it("sends the reader to the consumer guide instead of showing registry auth", () => {
    expect(page).toContain("documentation-consumer-guide--docs");
    expect(readme).toContain("Consumer guide");
    expect(page).not.toContain("NODE_AUTH_TOKEN");
    expect(page).not.toContain("//npm.pkg.github.com");
  });

  it("needs no shared sidebar config, because unlisted pages follow the listed ones", () => {
    expect(previewSource).toContain("storySort");
    expect(previewSource).not.toContain('"Package and exports"');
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
