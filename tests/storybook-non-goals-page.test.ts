import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readme = readFileSync("README.md", "utf8");
const previewSource = readFileSync(".storybook/preview.ts", "utf8");
const mainSource = readFileSync(".storybook/main.ts", "utf8");
const pagePath = "docs/non-goals.mdx";
const flatten = (text: string) => text.toLowerCase().replace(/\s+/g, " ");
const page = existsSync(pagePath) ? readFileSync(pagePath, "utf8") : "";

const scripts = Object.keys(
  (
    JSON.parse(readFileSync("package.json", "utf8")) as {
      scripts: Record<string, string>;
    }
  ).scripts,
);

// The README section is the only sanctioned source of non-goals. Every expectation
// below is derived from it, so the page cannot invent a scope boundary and the
// README cannot quietly drop one the page keeps advertising.
const nonGoalsSource = readme.slice(
  readme.indexOf("## Non-goals"),
  readme.indexOf("## Source scales"),
);
const bullets = nonGoalsSource
  .split("\n")
  .filter((line) => line.startsWith("- "))
  .map((line) => line.slice(2));
const catalogBullet =
  bullets.find((bullet) => bullet.includes("`HomeDemo`")) ?? "";
const ruleBullets = bullets.filter((bullet) => bullet !== catalogBullet);

const backticked = (text: string): string[] => [
  ...new Set([...text.matchAll(/`([^`]+)`/g)].map((match) => match[1])),
];

const palette = [
  ...new Set(
    [
      ...(nonGoalsSource.match(
        /PDF ([A-Z][a-z]+), ([A-Z][a-z]+), and ([A-Z][a-z]+)/,
      ) ?? []),
    ].slice(1),
  ),
];

const readmeRoutes = [
  ...new Set([...catalogBullet.matchAll(/`(\/ds[\w/-]*)`/g)].map((m) => m[1])),
].sort();

describe("non-goals docs page", () => {
  it("exists and titles itself under the documentation group", () => {
    expect(page).toMatch(/<Meta\s+title="Documentation\/Non-goals"/);
  });

  it("is picked up by the docs glob only, never by the component stories glob", () => {
    const globs = mainSource.match(/"\.\.\/[^"]+"/g) ?? [];
    expect(globs.filter((glob) => glob.includes("/docs/"))).toEqual([
      '"../docs/**/*.mdx"',
    ]);
  });

  it("reads a non-goals list from the README worth mirroring", () => {
    expect(nonGoalsSource.length).toBeGreaterThan(200);
    expect(bullets.length).toBeGreaterThanOrEqual(5);
    expect(ruleBullets.length).toBeGreaterThanOrEqual(2);
  });

  it("repeats every token family the README rules out", () => {
    const anchors = backticked(ruleBullets.join("\n")).filter(
      (anchor) => !anchor.startsWith("/ds") && !anchor.startsWith("#"),
    );
    expect(anchors.length).toBeGreaterThan(5);
    expect(anchors.filter((anchor) => !page.includes(`\`${anchor}\``))).toEqual(
      [],
    );
  });

  it("counts the shipped component inventory the README enumerates", () => {
    const inventory = ["organisms", "molecules", "atoms", "particles"].map(
      (tier) => ({
        tier,
        count: [
          ...(
            nonGoalsSource.match(
              new RegExp(`The only shipped ${tier} are ([^.]*)\\.`),
            )?.[1] ?? ""
          ).matchAll(/`([^`]+)`/g),
        ].length,
      }),
    );
    expect(inventory.every(({ count }) => count > 0)).toBe(true);
    expect(
      inventory
        .filter(({ tier, count }) => !page.includes(`${count} ${tier}`))
        .map(({ tier }) => tier),
    ).toEqual([]);
  });

  it("names the certification palette it refuses to generalise", () => {
    expect(palette.length).toBe(3);
    expect(palette.filter((name) => !page.includes(name))).toEqual([]);
  });

  it("keeps every issue it cites inside the README and inside the non-goals list", () => {
    const cited = [...new Set([...(page.match(/#\d+/g) ?? [])])];
    expect(cited.length).toBeGreaterThan(0);
    expect(cited.filter((issue) => !readme.includes(issue))).toEqual([]);
    expect(cited.filter((issue) => !nonGoalsSource.includes(issue))).toEqual(
      [],
    );
  });

  it("lists exactly the shipped catalog routes the README declares", () => {
    expect(readmeRoutes.length).toBeGreaterThanOrEqual(7);
    const pageRoutes = [
      ...new Set(
        [...page.matchAll(/`(\/ds[\w/-]*)`/g)].map((match) => match[1]),
      ),
    ].sort();
    expect(pageRoutes).toEqual(readmeRoutes);
  });

  it("states the gates that hold the no-send, no-API, no-vendor line", () => {
    const invariants = [
      "does not send mail",
      "does not call LinkedIn APIs",
      "does not call a print vendor",
    ];
    for (const invariant of invariants) {
      expect(flatten(readme)).toContain(invariant.toLowerCase());
      expect(flatten(page)).toContain(invariant.toLowerCase());
    }
    const gates = ["email:check", "linkedin:check", "pdf:check"];
    expect(gates.filter((name) => !scripts.includes(name))).toEqual([]);
    const mentioned = [...page.matchAll(/`pnpm ([\w:-]+)`/g)].map(
      (match) => match[1],
    );
    expect(
      mentioned.filter(
        (name) => name.endsWith(":check") && !scripts.includes(name),
      ),
    ).toEqual([]);
  });

  it("says templates ship without automated tests, as the README does", () => {
    const claim = "templates have no automated tests by design";
    expect(readme).toContain(claim);
    expect(flatten(page)).toContain(claim);
  });

  it("derives every script it names from the scripts that actually exist", () => {
    const commands = [
      ...new Set([
        ...[...page.matchAll(/`pnpm ([\w:-]+)[^`]*`/g)].map(
          (match) => `pnpm ${match[1]}`,
        ),
        ...(page.match(/^```bash\n[\s\S]*?^```$/gm) ?? []).flatMap((fence) =>
          fence
            .replace(/^```bash\n/, "")
            .replace(/\n```$/, "")
            .split("\n")
            .map((command) => command.trim())
            .filter(
              (command) => command.length > 0 && !command.startsWith("#"),
            ),
        ),
      ]),
    ];
    const unknown = commands.filter((command) => {
      const name = command.match(/^pnpm ([\w:-]+)$/)?.[1];
      return name === undefined || !scripts.includes(name);
    });
    expect(unknown).toEqual([]);
  });

  it("links the pages a reader should read instead", () => {
    expect(page).toContain("documentation-introduction--docs");
    expect(page).toContain("documentation-consumer-guide--docs");
  });

  it("needs no shared sidebar config, because unlisted pages follow the listed ones", () => {
    expect(previewSource).toContain("storySort");
    expect(previewSource).not.toContain('"Non-goals"');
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
