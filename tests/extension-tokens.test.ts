import { execSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const pairs = {
  success: { fill: "primitive.color.green.800", text: "primitive.color.white" },
  warning: { fill: "primitive.color.amber.600", text: "primitive.color.black" },
  info: { fill: "primitive.color.blue.700", text: "primitive.color.white" },
} as const;

const deferredHex = ["#9ac23c", "#ecc623", "#5466ae", "#006852"];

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

function loadTree(): TokenNode {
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
  return found.sort().reduce((tree, file) => merge(tree, readJson(file)), {});
}

function at(tree: TokenNode, tokenPath: string): TokenNode {
  const node = tokenPath.split(".").reduce<unknown>((current, key) => {
    if (current === null || typeof current !== "object") {
      return undefined;
    }
    return (current as TokenNode)[key];
  }, tree);
  expect(node, tokenPath).toBeTypeOf("object");
  return node as TokenNode;
}

function hexOf(tree: TokenNode, tokenPath: string): string {
  const value = at(tree, tokenPath).$value as { hex?: string };
  expect(value.hex, tokenPath).toMatch(/^#[0-9a-f]{6}$/);
  return value.hex ?? "";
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

test("extension pairs alias primitive green, amber, and blue", () => {
  const tree = loadTree();
  const group = at(tree, "extension.color");
  expect(group.$description).toContain("#95");
  for (const [name, pair] of Object.entries(pairs)) {
    expect(at(tree, `extension.color.${name}`).$value).toBe(`{${pair.fill}}`);
    expect(at(tree, `extension.color.${name}-foreground`).$value).toBe(
      `{${pair.text}}`,
    );
    expect(
      contrast(hexOf(tree, pair.fill), hexOf(tree, pair.text)),
    ).toBeGreaterThanOrEqual(4.5);
  }
});

const brandOnDark = {
  primitive: "primitive.color.brand.550",
  band: "primitive.color.neutral.950",
  hex: "#008c6e",
} as const;

test("brand-on-dark aliases brand 550 and clears AA on the dark band", () => {
  const tree = loadTree();
  expect(at(tree, "extension.color.brand-on-dark").$value).toBe(
    `{${brandOnDark.primitive}}`,
  );
  expect(hexOf(tree, brandOnDark.primitive)).toBe(brandOnDark.hex);
  expect(
    contrast(hexOf(tree, brandOnDark.primitive), hexOf(tree, brandOnDark.band)),
  ).toBeGreaterThanOrEqual(4.5);
  const description = at(tree, "extension.color").$description as string;
  expect(description).toContain("#95");
  expect(description).toContain("deferred to post-0.1");
  expect(description).toContain("brand-on-dark");
});

test("theme build emits the three pairs and does not fill .dark", () => {
  execSync("node scripts/tokens.mjs build", { cwd: root, stdio: "pipe" });
  const css = readFileSync(
    path.join(root, "packages/ui/dist/tokens.theme.css"),
    "utf8",
  );
  const tree = loadTree();
  for (const [name, pair] of Object.entries(pairs)) {
    expect(declaration(css, `--${name}`)).toBe(hexOf(tree, pair.fill));
    expect(declaration(css, `--${name}-foreground`)).toBe(
      hexOf(tree, pair.text),
    );
    expect(css).toContain(`--color-${name}: var(--${name});`);
    expect(css).toContain(
      `--color-${name}-foreground: var(--${name}-foreground);`,
    );
  }
  expect(declaration(css, "--brand-on-dark")).toBe(brandOnDark.hex);
  expect(css).toContain("--color-brand-on-dark: var(--brand-on-dark);");
  const dark = css.match(/\.dark \{([\s\S]*?)\n\}/);
  expect(dark?.[1] ?? "").not.toMatch(/--[a-z0-9-]+\s*:/);
  const emitted = css.toLowerCase();
  for (const hex of deferredHex) {
    expect(emitted.includes(hex)).toBe(false);
  }
});
