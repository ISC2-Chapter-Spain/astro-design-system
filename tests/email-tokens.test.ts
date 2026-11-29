import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";
import { emailFixtureIssue } from "../scripts/email.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const colorNames = [
  "background",
  "foreground",
  "primary",
  "primary-foreground",
  "border",
  "muted",
] as const;

const spacingNames = ["1", "2", "4", "6"] as const;

const deferredHex = ["#274e13", "#468145", "#14652b", "#ebebeb"];

type TokenNode = { [key: string]: unknown };

type EmailValue = {
  property: string;
  value: string;
  source: string;
};

type EmailSubset = {
  color: Record<string, EmailValue>;
  font: { family: EmailValue };
  spacing: Record<string, EmailValue>;
  radius: { base: EmailValue };
  unsupported: string[];
  unresolved: {
    primary: { mapped: string; alternate: string; issue: number };
  };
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

function loadTree(): TokenNode {
  const files = [
    "tokens/primitive/color.json",
    "tokens/primitive/font.json",
    "tokens/primitive/radius.json",
    "tokens/primitive/space.json",
    "tokens/semantic/color.json",
    "tokens/semantic/font.json",
    "tokens/semantic/radius.json",
    "tokens/semantic/spacing.json",
  ];
  return files.reduce(
    (tree, file) => merge(tree, readJson(path.join(root, file))),
    {},
  );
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

function resolved(tree: TokenNode, tokenPath: string): unknown {
  let value = at(tree, tokenPath).$value;
  const seen = new Set<string>();
  while (
    typeof value === "string" &&
    value.startsWith("{") &&
    value.endsWith("}")
  ) {
    const next = value.slice(1, -1);
    expect(seen.has(next), next).toBe(false);
    seen.add(next);
    value = at(tree, next).$value;
  }
  return value;
}

function hexOf(tree: TokenNode, tokenPath: string): string {
  const value = resolved(tree, tokenPath) as { hex?: string };
  expect(value.hex, tokenPath).toMatch(/^#[0-9a-f]{6}$/);
  return value.hex ?? "";
}

function pixels(tree: TokenNode, tokenPath: string): string {
  const value = resolved(tree, tokenPath) as { value?: number; unit?: string };
  expect(value.unit, tokenPath).toBe("rem");
  expect(value.value, tokenPath).toBeTypeOf("number");
  return `${(value.value ?? 0) * 16}px`;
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

function subset(): EmailSubset {
  return readJson(path.join(root, "emails/subset.json")) as EmailSubset;
}

test("the email subset maps the semantic colors, Arial, and spacing", () => {
  const tree = loadTree();
  const map = subset();
  expect(Object.keys(map.color).sort()).toEqual([...colorNames].sort());
  expect(map.color.background).toEqual({
    property: "background-color",
    value: hexOf(tree, "semantic.color.background"),
    source: "semantic.color.background",
  });
  expect(map.color.foreground).toEqual({
    property: "color",
    value: hexOf(tree, "semantic.color.foreground"),
    source: "semantic.color.foreground",
  });
  expect(map.color.primary).toEqual({
    property: "background-color",
    value: hexOf(tree, "semantic.color.primary"),
    source: "semantic.color.primary",
  });
  expect(map.color["primary-foreground"]).toEqual({
    property: "color",
    value: hexOf(tree, "semantic.color.primary-foreground"),
    source: "semantic.color.primary-foreground",
  });
  expect(map.color.border).toEqual({
    property: "border-color",
    value: hexOf(tree, "semantic.color.border"),
    source: "semantic.color.border",
  });
  expect(map.color.muted).toEqual({
    property: "background-color",
    value: hexOf(tree, "semantic.color.muted"),
    source: "semantic.color.muted",
  });
  expect(map.font.family).toEqual({
    property: "font-family",
    value: "Arial, sans-serif",
    source: "primitive.font.family.sans",
  });
  expect(resolved(tree, "primitive.font.family.sans")).toEqual([
    "Open Sans",
    "Arial",
  ]);
  expect(map.font.family.value).not.toContain("Open Sans");
  expect(Object.keys(map.spacing).sort()).toEqual([...spacingNames].sort());
  for (const name of spacingNames) {
    expect(map.spacing[name]).toEqual({
      property: "padding",
      value: pixels(tree, `primitive.space.${name}`),
      source: `primitive.space.${name}`,
    });
  }
  expect(map.radius.base).toEqual({
    property: "border-radius",
    value: "0",
    source: "semantic.radius",
  });
  expect(resolved(tree, "semantic.radius")).toEqual({
    value: 0.5,
    unit: "rem",
  });
  expect(map.unsupported).toEqual(["box-shadow", "var(", "calc("]);
  expect(map.unresolved.primary).toEqual({
    mapped: map.color.primary?.value,
    alternate: "#006852",
    issue: 94,
  });
  const mapped = Object.values(map.color).map((entry) => entry.value);
  expect(mapped).not.toContain(map.unresolved.primary.alternate);
  for (const hex of deferredHex) {
    expect(mapped).not.toContain(hex);
  }
  expect(
    contrast(
      map.color.primary?.value ?? "",
      map.color["primary-foreground"]?.value ?? "",
    ),
  ).toBeGreaterThanOrEqual(4.5);
  expect(
    contrast(
      map.color.foreground?.value ?? "",
      map.color.background?.value ?? "",
    ),
  ).toBeGreaterThanOrEqual(4.5);
  expect(
    contrast(map.color.foreground?.value ?? "", map.color.muted?.value ?? ""),
  ).toBeGreaterThanOrEqual(4.5);
  expect(JSON.stringify(map)).not.toMatch(/smtp:|mailto:/);
});

test("the newsletter fixture uses the subset and rejects web-only css", () => {
  const map = subset();
  const html = readFileSync(
    path.join(root, "emails/fixtures/valid-newsletter.html"),
    "utf8",
  );
  expect(html).toContain("background-color:#ffffff");
  expect(html).toContain("color:#0a0a0a");
  expect(html).toContain("background-color:#3f8e44");
  expect(html).toContain("color:#000000");
  expect(html).toContain("background-color:#f5f5f5");
  expect(html).toContain("border:1px solid #e5e5e5");
  expect(html).toContain("font-family:Arial, sans-serif");
  expect(html).toContain("padding:24px");
  expect(html).toContain("padding:16px");
  expect(emailFixtureIssue(html, map)).toBeNull();
  const shadow =
    '<table role="presentation"><tbody><tr><td style="box-shadow:0 1px 2px #000000;">Hi</td></tr></tbody></table>';
  expect(emailFixtureIssue(shadow, map)).toBe("box-shadow is not allowed");
  const variable =
    '<table role="presentation"><tbody><tr><td style="color:var(--foreground);">Hi</td></tr></tbody></table>';
  expect(emailFixtureIssue(variable, map)).toBe(
    "custom property is not allowed",
  );
  const calc =
    '<table role="presentation"><tbody><tr><td style="padding:calc(4px);">Hi</td></tr></tbody></table>';
  expect(emailFixtureIssue(calc, map)).toBe("calc is not allowed");
  const chapter =
    '<table role="presentation"><tbody><tr><td style="background-color:#006852;">Hi</td></tr></tbody></table>';
  expect(emailFixtureIssue(chapter, map)).toBe(
    "color is outside the email subset",
  );
  const openSans =
    '<table role="presentation"><tbody><tr><td style="font-family:Open Sans, Arial;">Hi</td></tr></tbody></table>';
  expect(emailFixtureIssue(openSans, map)).toBe(
    "font is outside the email subset",
  );
});
