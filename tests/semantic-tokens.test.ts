import { execSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const colorAliases = {
  background: "primitive.color.white",
  foreground: "primitive.color.neutral.950",
  card: "primitive.color.white",
  "card-foreground": "primitive.color.neutral.950",
  popover: "primitive.color.white",
  "popover-foreground": "primitive.color.neutral.950",
  primary: "primitive.color.brand.500",
  "primary-foreground": "primitive.color.black",
  link: "primitive.color.brand.600",
  "link-blue": "primitive.color.link-blue",
  secondary: "primitive.color.neutral.100",
  "secondary-foreground": "primitive.color.neutral.900",
  muted: "primitive.color.neutral.100",
  "muted-foreground": "primitive.color.neutral.500",
  accent: "primitive.color.neutral.100",
  "accent-foreground": "primitive.color.neutral.900",
  destructive: "primitive.color.red.600",
  border: "primitive.color.neutral.200",
  input: "primitive.color.neutral.200",
  ring: "primitive.color.neutral.400",
  "chart-1": "primitive.color.brand.500",
  "chart-2": "primitive.color.blue.600",
  "chart-3": "primitive.color.amber.600",
  "chart-4": "primitive.color.red.600",
  "chart-5": "primitive.color.neutral.600",
  sidebar: "primitive.color.neutral.50",
  "sidebar-foreground": "primitive.color.neutral.950",
  "sidebar-primary": "primitive.color.brand.500",
  "sidebar-primary-foreground": "primitive.color.black",
  "sidebar-accent": "primitive.color.neutral.100",
  "sidebar-accent-foreground": "primitive.color.neutral.900",
  "sidebar-border": "primitive.color.neutral.200",
  "sidebar-ring": "primitive.color.neutral.400",
};

type TokenNode = { [key: string]: unknown };

function readJson(file: string): TokenNode {
  return JSON.parse(readFileSync(file, "utf8")) as TokenNode;
}

function merge(base: TokenNode, extra: TokenNode): TokenNode {
  for (const [key, value] of Object.entries(extra)) {
    if (!(key in base)) {
      base[key] = value;
      continue;
    }
    const current = base[key];
    if (
      key.startsWith("$") ||
      current === null ||
      typeof current !== "object" ||
      value === null ||
      typeof value !== "object"
    ) {
      throw new Error(`conflicting token key ${key}`);
    }
    merge(current as TokenNode, value as TokenNode);
  }
  return base;
}

function tokenFiles(): string[] {
  const found: string[] = [];
  function walk(current: string) {
    for (const entry of readdirSync(current)) {
      if (entry === "schema" || entry === "fixtures") {
        continue;
      }
      const full = path.join(current, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (entry.endsWith(".json")) {
        found.push(full);
      }
    }
  }
  walk(path.join(root, "tokens"));
  return found.sort();
}

function loadTree(): TokenNode {
  return tokenFiles().reduce((tree, file) => merge(tree, readJson(file)), {});
}

function lookup(tree: TokenNode, tokenPath: string): unknown {
  return tokenPath.split(".").reduce<unknown>((current, key) => {
    if (current === null || typeof current !== "object") {
      return undefined;
    }
    return (current as TokenNode)[key];
  }, tree);
}

function at(tree: TokenNode, tokenPath: string): TokenNode {
  const node = lookup(tree, tokenPath);
  expect(node, tokenPath).toBeTypeOf("object");
  return node as TokenNode;
}

function paths(
  node: unknown,
  prefix: string[] = [],
  found: string[] = [],
): string[] {
  if (node === null || typeof node !== "object") {
    return found;
  }
  const record = node as TokenNode;
  if ("$value" in record) {
    found.push(prefix.join("."));
    return found;
  }
  for (const [key, value] of Object.entries(record)) {
    if (!key.startsWith("$")) {
      paths(value, prefix.concat(key), found);
    }
  }
  return found;
}

function channel(hex: string, start: number): number {
  const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function contrast(first: string, second: string): number {
  const luminance = (hex: string) =>
    0.2126 * channel(hex, 1) +
    0.7152 * channel(hex, 3) +
    0.0722 * channel(hex, 5);
  const lighter = Math.max(luminance(first), luminance(second));
  const darker = Math.min(luminance(first), luminance(second));
  return (lighter + 0.05) / (darker + 0.05);
}

function declaration(css: string, name: string): string {
  const match = css.match(new RegExp(`(?:^|\\n)\\s*${name}:\\s*([^;]+);`));
  expect(match, name).not.toBeNull();
  return match?.[1]?.trim() ?? "";
}

test("semantic tokens alias primitives and avoid forbidden names", () => {
  const tree = loadTree();
  const color = at(tree, "semantic.color");
  expect(color.$extensions).toMatchObject({
    "com.isc2.chapter.spain": {
      primaryReview: 94,
      darkReview: 95,
      dark: "deferred",
    },
  });
  expect(color.$description).toContain("#95");
  expect(color.$description).toContain("deferred to post-0.1");
  for (const [name, target] of Object.entries(colorAliases)) {
    expect(at(tree, `semantic.color.${name}`).$value).toBe(`{${target}}`);
  }
  expect(at(tree, "semantic.font.sans").$value).toBe(
    "{primitive.font.family.sans}",
  );
  expect(at(tree, "semantic.font.mono").$value).toBe(
    "{primitive.font.family.mono}",
  );
  expect(at(tree, "semantic.radius").$value).toBe("{primitive.radius.base}");
  expect(at(tree, "semantic.spacing").$value).toBe("{primitive.space.1}");
  expect(lookup(tree, "semantic.radius.sm")).toBeUndefined();
  const names = paths(tree);
  for (const tokenPath of names) {
    expect(tokenPath).not.toMatch(
      /color\.text|color\.action|color\.surface|color\.focus/,
    );
    expect(tokenPath.startsWith("component.")).toBe(false);
  }
});

test("theme build maps the primary pair and leaves dark unset", () => {
  execSync("node scripts/tokens.mjs build", { cwd: root, stdio: "pipe" });
  const css = readFileSync(
    path.join(root, "packages/ui/dist/tokens.theme.css"),
    "utf8",
  );
  expect(declaration(css, "--primary")).toBe("#3f8e44");
  expect(declaration(css, "--primary-foreground")).toBe("#000000");
  expect(declaration(css, "--link")).toBe("#2f7434");
  expect(declaration(css, "--link-blue")).toBe("#227cb4");
  expect(declaration(css, "--destructive")).toBe("#dc2626");
  expect(css).toContain("--color-primary: var(--primary);");
  expect(css).toContain(
    "--color-primary-foreground: var(--primary-foreground);",
  );
  expect(css).toContain("--color-link: var(--link);");
  expect(css).toContain("--color-link-blue: var(--link-blue);");
  expect(css).toContain("--color-foreground: var(--foreground);");
  expect(css).toContain("--font-sans: var(--font-sans);");
  expect(css).toContain("--font-mono: var(--font-mono);");
  expect(css).toContain("--spacing: var(--spacing);");
  expect(css).toContain("--radius-sm: calc(var(--radius) - 4px);");
  expect(css).toContain("--radius-md: calc(var(--radius) - 2px);");
  expect(css).toContain("--radius-lg: var(--radius);");
  expect(css).toContain("--radius-xl: calc(var(--radius) + 4px);");
  expect(css).not.toContain("--radius-2xl:");
  const dark = css.match(/\.dark \{([\s\S]*?)\n\}/);
  expect(dark?.[0]).toContain("#95");
  expect(dark?.[0]).toContain("deferred dark theme to post-0.1");
  expect(dark?.[1] ?? "").not.toMatch(/--[a-z0-9-]+\s*:/);
  expect(contrast("#3f8e44", "#000000")).toBeGreaterThanOrEqual(4.5);
  expect(contrast("#3f8e44", "#ffffff")).toBeLessThan(4.5);
  expect(contrast("#2f7434", "#ffffff")).toBeGreaterThanOrEqual(4.5);
  expect(contrast("#2f7434", "#f5f5f5")).toBeGreaterThanOrEqual(4.5);
  expect(contrast("#227cb4", "#ffffff")).toBeGreaterThanOrEqual(4.5);
  expect(contrast("#227cb4", "#f5f5f5")).toBeLessThan(4.5);
  expect(contrast("#dc2626", "#ffffff")).toBeGreaterThanOrEqual(4.5);
});

test("component source does not import semantic tokens", () => {
  const files: string[] = [];
  function walk(current: string) {
    for (const entry of readdirSync(current)) {
      const full = path.join(current, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (/\.(tsx?|css)$/.test(entry)) {
        files.push(full);
      }
    }
  }
  walk(path.join(root, "packages/ui/src"));
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    expect(text, path.relative(root, file)).not.toMatch(
      /semantic\.(color|font|radius|spacing)/,
    );
  }
});
