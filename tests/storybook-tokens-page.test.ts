import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readme = readFileSync("README.md", "utf8");
const previewSource = readFileSync(".storybook/preview.ts", "utf8");
const mainSource = readFileSync(".storybook/main.ts", "utf8");
const pagePath = "docs/tokens-overview.mdx";
const page = existsSync(pagePath) ? readFileSync(pagePath, "utf8") : "";

const scripts = Object.keys(
  (
    JSON.parse(readFileSync("package.json", "utf8")) as {
      scripts: Record<string, string>;
    }
  ).scripts,
);

type Token = { path: string; value: unknown };

function walk(node: Record<string, unknown>, path: string[]): Token[] {
  return Object.entries(node).flatMap(([key, value]) => {
    if (key.startsWith("$") || typeof value !== "object" || value === null) {
      return [];
    }
    const next = [...path, key];
    if ("$value" in (value as Record<string, unknown>)) {
      return [
        {
          path: next.join("."),
          value: (value as { $value: unknown }).$value,
        },
      ];
    }
    return walk(value as Record<string, unknown>, next);
  });
}

// The committed sources are the authority: the page must describe what ships,
// never a token nobody wrote and never a hex the pipeline does not emit.
const tokenDirs = ["extension", "primitive", "semantic"];
const tokens = tokenDirs.flatMap((dir) =>
  readdirSync(`tokens/${dir}`)
    .filter((file) => file.endsWith(".json"))
    .flatMap((file) =>
      walk(
        JSON.parse(readFileSync(`tokens/${dir}/${file}`, "utf8")) as Record<
          string,
          unknown
        >,
        [],
      ),
    ),
);
const tokenPaths = new Set(tokens.map((token) => token.path));
const tokenHexes = new Set(
  tokens.flatMap((token) => {
    const value = token.value as { hex?: string } | null;
    return typeof value?.hex === "string" ? [value.hex.toLowerCase()] : [];
  }),
);

function propertyFor(path: string): string {
  const [group, ...rest] = path.split(".");
  return `--${[group, ...rest].join("-")}`;
}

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

describe("tokens overview docs page", () => {
  it("exists and titles itself under the documentation group", () => {
    expect(page).toMatch(/<Meta\s+title="Documentation\/Tokens"/);
  });

  it("is picked up by the docs glob only, never by the component stories glob", () => {
    const globs = mainSource.match(/"\.\.\/[^"]+"/g) ?? [];
    expect(globs.filter((glob) => glob.includes("/docs/"))).toEqual([
      '"../docs/**/*.mdx"',
    ]);
    expect(
      globs.filter(
        (glob) =>
          !glob.includes("/docs/") && !glob.includes("/packages/ui/src/"),
      ),
    ).toEqual([]);
  });

  it("derives its commands from the scripts that actually exist", () => {
    const commands = shellCommands(page);
    expect(commands.length).toBeGreaterThanOrEqual(3);
    const unknown = commands.filter((command) => {
      const name = command.match(/^pnpm ([\w:-]+)$/)?.[1];
      return name === undefined || !scripts.includes(name);
    });
    expect(unknown).toEqual([]);
  });

  it("names only custom properties the pipeline emits", () => {
    const properties = new Set(
      page.match(/--(?:semantic|extension|primitive)-[a-z0-9-]+/g) ?? [],
    );
    expect(properties.size).toBeGreaterThan(5);
    const invented = [...properties].filter(
      (property) =>
        !tokenPaths.has(
          property.replace(/^--([a-z]+)-/, "$1.").replaceAll("-", "."),
        ) && !tokens.some((token) => propertyFor(token.path) === property),
    );
    expect(invented).toEqual([]);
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

  it("quotes no color the token tree does not ship", () => {
    const hexes = new Set(
      (page.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((hex) => hex.toLowerCase()),
    );
    expect(hexes.size).toBeGreaterThanOrEqual(1);
    expect([...hexes].filter((hex) => !tokenHexes.has(hex))).toEqual([]);
  });

  it("pairs every mapped role with a utility the README documents", () => {
    const rows = page.match(
      /^\|\s*`(?:semantic|extension)\.[a-z0-9.-]+`\s*\|[^|]*\|[^|]*\|$/gm,
    );
    expect(rows).not.toBeNull();
    expect(rows?.length ?? 0).toBeGreaterThanOrEqual(8);
    const utilities = (rows ?? []).flatMap((row) => [
      ...row.matchAll(/`([a-z][a-z0-9-]*)`/g),
    ]);
    const missing = utilities
      .map((match) => match[1])
      .filter(
        (utility) =>
          !/^(semantic|extension)\./.test(utility) &&
          !readme.includes(`\`${utility}\``),
      );
    expect(missing).toEqual([]);
  });

  it("keeps every contrast ratio the README already established", () => {
    const ratios = new Set(page.match(/\d\.\d\d:1/g) ?? []);
    expect(ratios.size).toBeGreaterThan(2);
    expect([...ratios].filter((ratio) => !readme.includes(ratio))).toEqual([]);
  });

  it("says the dark block is empty because dark theme is deferred", () => {
    expect(page).toContain(".dark");
    expect(page).toContain("issues/95");
    expect(page).toContain("deferred to post-0.1");
    expect(page).toMatch(/sets nothing|emitted and empty/i);
  });

  it("carries the primary decision and its alternative", () => {
    expect(page).toContain("issues/94");
    expect(page).toContain("#3f8e44");
  });

  it("needs no shared sidebar config, because unlisted pages follow the listed ones", () => {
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
