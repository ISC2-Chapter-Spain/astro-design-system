import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readme = readFileSync("README.md", "utf8");
const changelog = readFileSync("CHANGELOG.md", "utf8");
const releaseScript = readFileSync("scripts/release.mjs", "utf8");
const previewSource = readFileSync(".storybook/preview.ts", "utf8");
const mainSource = readFileSync(".storybook/main.ts", "utf8");
const pagePath = "docs/versioning.mdx";
const page = existsSync(pagePath) ? readFileSync(pagePath, "utf8") : "";

const pkg = JSON.parse(readFileSync("packages/ui/package.json", "utf8")) as {
  version: string;
  release_maturity?: string;
};
const scripts = Object.keys(
  (
    JSON.parse(readFileSync("package.json", "utf8")) as {
      scripts: Record<string, string>;
    }
  ).scripts,
);

const releasedVersions = [
  ...changelog.matchAll(/^## \[(\d+\.\d+\.\d+)\]/gm),
].map((match) => match[1]);

describe("versioning and changelog docs page", () => {
  it("exists and titles itself under the documentation group", () => {
    expect(page).toMatch(
      /<Meta\s+title="Documentation\/Versioning and changelog"/,
    );
  });

  it("is picked up by the docs glob only, never by the component stories glob", () => {
    const globs = mainSource.match(/"\.\.\/[^"]+"/g) ?? [];
    expect(globs.filter((glob) => glob.includes("/docs/"))).toEqual([
      '"../docs/**/*.mdx"',
    ]);
  });

  it("quotes the version and maturity the manifest currently declares", () => {
    expect(pkg.version).toBe("0.1.0");
    expect(pkg.release_maturity).toBe("preprod");
    expect(page).toContain(`\`${pkg.version}\``);
    expect(page).toContain(`\`${pkg.release_maturity}\``);
    expect(page).toContain("packages/ui/package.json");
  });

  it("states the 0.y.z rule in the same words the README publishes", () => {
    for (const rule of ["0.y.z", "1.y.z"]) {
      expect(page).toContain(rule);
      expect(readme).toContain(rule);
    }
    expect(page).toContain("release_maturity");
  });

  it("points at the changelog as the shipped history and not at a copy", () => {
    expect(page).toContain("CHANGELOG.md");
    expect(releasedVersions[0]).toBe(pkg.version);
    expect(page).toContain(`[${pkg.version}]`);
  });

  it("quotes no release version the changelog does not hold", () => {
    const quoted = [
      ...new Set([...(page.match(/\[\d+\.\d+\.\d+\]/g) ?? [])]),
    ].map((literal) => literal.replace(/[[\]]/g, ""));
    expect(quoted.length).toBeGreaterThan(0);
    expect(
      quoted.filter((version) => !releasedVersions.includes(version)),
    ).toEqual([]);
  });

  it("describes the dry-run plan only as the release script builds it", () => {
    for (const fact of [
      "release/out/dry-run.json",
      "publish: false",
      "force_push_main: false",
      "ui-v",
    ]) {
      expect(releaseScript).toContain(fact.replace("release/out/", ""));
      expect(page).toContain(fact);
    }
    expect(releaseScript).toContain('"dry-run.json"');
  });

  it("derives every script it names from the scripts that actually exist", () => {
    const mentioned = [
      ...new Set(
        [...page.matchAll(/`pnpm ([\w:-]+)[^`]*`/g)].map(
          (match) => `pnpm ${match[1]}`,
        ),
      ),
    ];
    const fenced = (page.match(/^```bash\n[\s\S]*?^```$/gm) ?? []).flatMap(
      (fence) =>
        fence
          .replace(/^```bash\n/, "")
          .replace(/\n```$/, "")
          .split("\n")
          .map((command) => command.trim())
          .filter((command) => command.length > 0 && !command.startsWith("#")),
    );
    const commands = [...new Set([...mentioned, ...fenced])];
    expect(commands.length).toBeGreaterThanOrEqual(1);
    const unknown = commands.filter((command) => {
      const name = command.match(/^pnpm ([\w:-]+)$/)?.[1];
      return name === undefined || !scripts.includes(name);
    });
    expect(unknown).toEqual([]);
  });

  it("sends registry auth to the consumer guide instead of showing it", () => {
    expect(page).toContain("documentation-consumer-guide--docs");
    expect(page).not.toContain("NODE_AUTH_TOKEN");
    expect(page).not.toContain("//npm.pkg.github.com");
  });

  it("needs no shared sidebar config, because unlisted pages follow the listed ones", () => {
    expect(previewSource).toContain("storySort");
    expect(previewSource).not.toContain('"Versioning and changelog"');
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
