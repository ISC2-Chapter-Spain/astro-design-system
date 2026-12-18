import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";
import {
  type CertificationId,
  certificationForeground,
  certificationIds,
} from "../packages/ui/src/components/organisms/certification-header/types";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

type TokenNode = { [key: string]: unknown };

function readJson(file: string): TokenNode {
  return JSON.parse(readFileSync(path.join(root, file), "utf8")) as TokenNode;
}

/** The nine live isc2.org masthead values, ADR 0005 and issue #366. */
const expected: Record<CertificationId, string> = {
  cc: "#9ac23c",
  sscp: "#ef6b2a",
  cissp: "#468145",
  ccsp: "#007fad",
  cgrc: "#5466ae",
  csslp: "#eebe36",
  issap: "#02987a",
  issep: "#98a726",
  issmp: "#14652b",
};

function at(tree: TokenNode, tokenPath: string): TokenNode {
  const node = tokenPath
    .split(".")
    .reduce<TokenNode | undefined>((current, key) => {
      if (current === undefined || typeof current !== "object") {
        return undefined;
      }
      return (current as TokenNode)[key] as TokenNode | undefined;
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

const certificationTree = readJson("tokens/certification/color.json");
const primitiveTree = readJson("tokens/primitive/color.json");

/** Every token value in a document, ignoring descriptions so a note cannot fail a check. */
function leafValues(node: unknown, out: string[] = []): string[] {
  if (Array.isArray(node)) {
    for (const item of node) {
      leafValues(item, out);
    }
    return out;
  }
  if (node === null || typeof node !== "object") {
    return out;
  }
  const record = node as Record<string, unknown>;
  if ("$value" in record) {
    const raw = JSON.stringify(record.$value).toLowerCase();
    const hexes = raw.match(/#[0-9a-f]{6}/g) ?? [];
    const aliases = raw.match(/\{[^}]+\}/g) ?? [];
    out.push(...hexes, ...aliases);
  }
  for (const [key, value] of Object.entries(record)) {
    if (key === "$description" || key === "$extensions") {
      continue;
    }
    leafValues(value, out);
  }
  return out;
}

const white = hexOf(primitiveTree, "primitive.color.white");
const nearBlack = hexOf(primitiveTree, "primitive.color.neutral.950");

test("the certification group carries the nine live masthead values", () => {
  for (const certification of certificationIds) {
    expect(
      hexOf(certificationTree, `certification.color.${certification}`),
      certification,
    ).toBe(expected[certification]);
  }
  const group = certificationTree.certification as TokenNode;
  expect(
    Object.keys(group.color as TokenNode).filter((key) => !key.startsWith("$")),
  ).toEqual([...certificationIds]);
});

test("every pairing clears 4.5:1 for normal text through the WCAG formula", () => {
  for (const certification of certificationIds) {
    const band = hexOf(
      certificationTree,
      `certification.color.${certification}`,
    );
    const foreground =
      certificationForeground[certification] === "dark" ? nearBlack : white;
    const ratio = contrast(band, foreground);
    expect(ratio, `${certification} ${foreground}`).toBeGreaterThanOrEqual(4.5);
  }
});

test("the three flipped certifications fail AA with ISC2's own white pairing", () => {
  for (const certification of ["sscp", "issap", "issep"] as const) {
    expect(certificationForeground[certification]).toBe("dark");
    const band = hexOf(
      certificationTree,
      `certification.color.${certification}`,
    );
    expect(contrast(band, white), certification).toBeLessThan(4.5);
  }
  for (const certification of ["cissp", "ccsp", "cgrc", "issmp"] as const) {
    expect(certificationForeground[certification]).toBe("light");
    const band = hexOf(
      certificationTree,
      `certification.color.${certification}`,
    );
    expect(contrast(band, white), certification).toBeGreaterThanOrEqual(4.5);
  }
});

// The CC Lime is the one certified value the general palette adopts, as the PDF
// secondary accent (ADR 0007); the other eight stay out of primitive, semantic
// and extension tokens.
const sharedLime = "cc";

test("no primitive carries a certification color other than the shared Lime", () => {
  const values = leafValues(primitiveTree);
  for (const certification of certificationIds) {
    if (certification === sharedLime) {
      continue;
    }
    const hex = expected[certification];
    expect(values, certification).not.toContain(hex);
  }
});

test("no general-UI token aliases or repeats a certification color other than the shared Lime", () => {
  const generalUi = [
    ...leafValues(primitiveTree),
    ...leafValues(readJson("tokens/semantic/color.json")),
    ...leafValues(readJson("tokens/extension/color.json")),
  ];
  expect(generalUi.join(" ")).not.toContain("certification");
  for (const certification of certificationIds) {
    if (certification === sharedLime) {
      continue;
    }
    const hex = expected[certification];
    expect(generalUi, hex).not.toContain(hex);
  }
});

test("the shared Lime resolves to one hex in the primitive and certification groups", () => {
  const lime = hexOf(primitiveTree, "primitive.color.lime.500");
  expect(lime).toBe(expected[sharedLime]);
  expect(hexOf(certificationTree, "certification.color.cc")).toBe(lime);
});

test("the group description records the non-goal scope and the ADR", () => {
  const description =
    (at(certificationTree, "certification.color").$description as string) ?? "";
  expect(description).toContain("not general UI colors");
  expect(description).toContain("ADR 0005");
  expect(description).toContain("#95");
});
