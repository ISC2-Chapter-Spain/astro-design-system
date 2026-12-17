import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const steps = [
  "50",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
  "950",
];
const scales = ["brand", "neutral", "green", "amber", "red", "blue"] as const;

const brandHex = {
  "50": "#e3fee2",
  "100": "#b7fdb7",
  "200": "#9ee69f",
  "300": "#7fc580",
  "400": "#60a562",
  "500": "#3f8e44",
  "600": "#2f7434",
  "700": "#135d1c",
  "800": "#0b4412",
  "900": "#05300a",
  "950": "#011d03",
};

const tailwindHex = {
  neutral: {
    "50": "#fafafa",
    "100": "#f5f5f5",
    "200": "#e5e5e5",
    "300": "#d4d4d4",
    "400": "#a3a3a3",
    "500": "#737373",
    "600": "#525252",
    "700": "#404040",
    "800": "#262626",
    "900": "#171717",
    "950": "#0a0a0a",
  },
  green: {
    "50": "#f0fdf4",
    "100": "#dcfce7",
    "200": "#bbf7d0",
    "300": "#86efac",
    "400": "#4ade80",
    "500": "#22c55e",
    "600": "#16a34a",
    "700": "#15803d",
    "800": "#166534",
    "900": "#14532d",
    "950": "#052e16",
  },
  amber: {
    "50": "#fffbeb",
    "100": "#fef3c7",
    "200": "#fde68a",
    "300": "#fcd34d",
    "400": "#fbbf24",
    "500": "#f59e0b",
    "600": "#d97706",
    "700": "#b45309",
    "800": "#92400e",
    "900": "#78350f",
    "950": "#451a03",
  },
  red: {
    "50": "#fef2f2",
    "100": "#fee2e2",
    "200": "#fecaca",
    "300": "#fca5a5",
    "400": "#f87171",
    "500": "#ef4444",
    "600": "#dc2626",
    "700": "#b91c1c",
    "800": "#991b1b",
    "900": "#7f1d1d",
    "950": "#450a0a",
  },
  blue: {
    "50": "#eff6ff",
    "100": "#dbeafe",
    "200": "#bfdbfe",
    "300": "#93c5fd",
    "400": "#60a5fa",
    "500": "#3b82f6",
    "600": "#2563eb",
    "700": "#1d4ed8",
    "800": "#1e40af",
    "900": "#1e3a8a",
    "950": "#172554",
  },
};

// The nine live certification colors are not here: they ship in tokens/certification
// (issue #96 decision, ADR 0005). The PDF rows stay deferred, and #468145, #14652b,
// #9ac23c and #5466ae moved out of this list because the live set reuses them.
const deferredHex = [
  "#006852",
  "#274e13",
  "#ebebeb",
  "#ecc623",
  "#88c0c1",
  "#f07133",
  "#0099d7",
  "#c64588",
  "#66205a",
  "#c52a33",
  "#c7a9d0",
  "#279595",
  "#f7a685",
];

type TokenNode = {
  $type?: string;
  $value?: unknown;
  $description?: string;
  $extensions?: Record<string, unknown>;
  [key: string]: unknown;
};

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
  const dir = path.join(root, "tokens");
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
  walk(dir);
  return found.sort();
}

function loadTree(): TokenNode {
  return tokenFiles().reduce((tree, file) => merge(tree, readJson(file)), {});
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

function hexOf(node: TokenNode): string {
  const value = node.$value as { hex?: string };
  return value.hex ?? "";
}

function walkValues(node: unknown, visit: (token: TokenNode) => void) {
  if (node === null || typeof node !== "object") {
    return;
  }
  const record = node as TokenNode;
  if ("$value" in record) {
    visit(record);
    return;
  }
  for (const [key, value] of Object.entries(record)) {
    if (!key.startsWith("$")) {
      walkValues(value, visit);
    }
  }
}

test("primitive folder and required paths exist", () => {
  for (const file of [
    "color.json",
    "space.json",
    "font.json",
    "radius.json",
    "motion.json",
  ]) {
    expect(
      tokenFiles().some((found) =>
        found.endsWith(path.join("tokens", "primitive", file)),
      ),
    ).toBe(true);
  }
  const tree = loadTree();
  for (const scale of scales) {
    for (const step of steps) {
      expect(at(tree, `primitive.color.${scale}.${step}`).$value).toBeTruthy();
    }
  }
  for (const name of ["white", "black"]) {
    expect(at(tree, `primitive.color.${name}`).$value).toBeTruthy();
  }
  for (const step of [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "8",
    "10",
    "12",
    "16",
    "20",
    "24",
  ]) {
    expect(at(tree, `primitive.space.${step}`).$value).toEqual({
      value: Number(step) / 4,
      unit: "rem",
    });
  }
  expect(at(tree, "primitive.font.family.sans").$value).toEqual([
    "Open Sans",
    "Arial",
  ]);
  expect(at(tree, "primitive.font.family.sans").$description).toContain(
    "Open Sans with Arial fallback",
  );
  expect(at(tree, "primitive.font.family.sans").$description).not.toContain(
    "conflict stays in issue #103",
  );
  expect(at(tree, "primitive.font.family.mono").$value).toEqual([
    "ui-monospace",
    "SFMono-Regular",
    "Menlo",
    "Monaco",
    "Consolas",
    "Liberation Mono",
    "Courier New",
    "monospace",
  ]);
  for (const [name, value] of [
    ["xs", 0.75],
    ["sm", 0.875],
    ["base", 1],
    ["lg", 1.125],
    ["xl", 1.25],
    ["2xl", 1.5],
    ["3xl", 1.875],
    ["4xl", 2.25],
  ] as const) {
    expect(at(tree, `primitive.font.size.${name}`).$value).toEqual({
      value,
      unit: "rem",
    });
  }
  expect(at(tree, "primitive.font.weight.regular").$value).toBe(400);
  expect(at(tree, "primitive.font.weight.bold").$value).toBe(700);
  expect(at(tree, "primitive.font.lineHeight.tight").$value).toBe(1.25);
  expect(at(tree, "primitive.font.lineHeight.normal").$value).toBe(1.5);
  expect(at(tree, "primitive.font.lineHeight.relaxed").$value).toBe(1.75);
  expect(at(tree, "primitive.radius.base").$value).toEqual({
    value: 0.5,
    unit: "rem",
  });
  expect(at(tree, "primitive.duration.fast").$value).toEqual({
    value: 150,
    unit: "ms",
  });
  expect(at(tree, "primitive.duration.base").$value).toEqual({
    value: 300,
    unit: "ms",
  });
  expect(at(tree, "primitive.duration.slow").$value).toEqual({
    value: 500,
    unit: "ms",
  });
  expect(at(tree, "primitive.easing.linear").$value).toEqual([0, 0, 1, 1]);
  expect(at(tree, "primitive.easing.in").$value).toEqual([0.4, 0, 1, 1]);
  expect(at(tree, "primitive.easing.out").$value).toEqual([0, 0, 0.2, 1]);
  expect(at(tree, "primitive.easing.in-out").$value).toEqual([0.4, 0, 0.2, 1]);
});

test("brand 500 is the provisional PDF green and other greens stay out", () => {
  const tree = loadTree();
  const brand = at(tree, "primitive.color.brand");
  expect(brand.$description).toContain("#94");
  expect(brand.$description).toContain("#006852");
  expect(brand.$extensions).toMatchObject({
    "com.isc2.chapter.spain": {
      review: 94,
      provisional: true,
      sourceHex: "#3f8e44",
    },
  });
  for (const step of steps) {
    expect(hexOf(at(tree, `primitive.color.brand.${step}`))).toBe(
      brandHex[step as keyof typeof brandHex],
    );
  }
  for (const scale of ["neutral", "green", "amber", "red", "blue"] as const) {
    for (const step of steps) {
      expect(hexOf(at(tree, `primitive.color.${scale}.${step}`))).toBe(
        tailwindHex[scale][step as keyof typeof brandHex],
      );
    }
  }
  const present = new Set<string>();
  walkValues(tree, (token) => {
    const value = token.$value as { hex?: string };
    if (typeof value?.hex === "string") {
      present.add(value.hex.toLowerCase());
    }
  });
  for (const hex of deferredHex) {
    expect(present.has(hex)).toBe(false);
  }
});

test("component source does not import primitive tokens", () => {
  const sourceRoot = path.join(root, "packages/ui/src");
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
  walk(sourceRoot);
  expect(files.length).toBeGreaterThan(0);
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    expect(text, path.relative(root, file)).not.toMatch(
      /tokens\/primitive|primitive\.(color|space|font|radius|duration|easing)/,
    );
  }
});
