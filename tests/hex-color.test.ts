import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Hex } from "../docs/components/Hex";
import {
  HexColorError,
  resolveHexColor,
  WCAG_AA_CONTRAST,
} from "../docs/components/hex-color";

const HEX = /^#[0-9a-fA-F]{6}$/;
const CANVAS = "#ffffff";

const pages = [
  "docs/brand-audit.mdx",
  "docs/consumer-guide.mdx",
  "docs/email-tokens.mdx",
  "docs/tokens-overview.mdx",
];

function channelsOf(hex: string): number[] {
  return [1, 3, 5].map((offset) =>
    Number.parseInt(hex.slice(offset, offset + 2), 16),
  );
}

function luminanceOf(hex: string): number {
  const linear = channelsOf(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastOf(first: string, second: string): number {
  const [lighter, darker] = [luminanceOf(first), luminanceOf(second)].sort(
    (a, b) => b - a,
  );
  return (lighter + 0.05) / (darker + 0.05);
}

function literalsFromPagesOf(page: string): string[] {
  const found = new Set<string>();
  for (const match of readFileSync(page, "utf8").matchAll(
    /#[0-9a-fA-F]{6}\b/g,
  )) {
    found.add(match[0]);
  }
  return [...found];
}

function literalsFromPages(): string[] {
  const found = new Set<string>();
  for (const page of pages) {
    for (const literal of literalsFromPagesOf(page)) found.add(literal);
  }
  return [...found].sort();
}

describe("hex colour resolution", () => {
  it("resolves every literal used on the four documentation pages to AA", () => {
    const literals = literalsFromPages();
    for (const page of pages) {
      expect(literalsFromPagesOf(page).length, page).toBeGreaterThan(0);
    }
    for (const literal of literals) {
      const resolved = resolveHexColor(literal, CANVAS);
      expect(resolved.literal, literal).toBe(literal);
      expect(resolved.ratio, literal).toBeGreaterThanOrEqual(WCAG_AA_CONTRAST);
      expect(
        HEX.test(resolved.textColor),
        `${literal} → ${resolved.textColor}`,
      ).toBe(true);
      expect(resolved.ratio, literal).toBeCloseTo(
        contrastOf(resolved.textColor, CANVAS),
        6,
      );
      const literalRatio = contrastOf(literal, CANVAS);
      expect(resolved.literalRatio, literal).toBeCloseTo(literalRatio, 6);
      if (literalRatio >= WCAG_AA_CONTRAST) {
        expect(resolved.textColor, `${literal} clears AA unchanged`).toBe(
          literal.toLowerCase(),
        );
      } else {
        expect(resolved.textColor, `${literal} needs darkening`).not.toBe(
          literal.toLowerCase(),
        );
        expect(
          luminanceOf(resolved.textColor),
          `${literal} darkens`,
        ).toBeLessThan(luminanceOf(literal));
      }
    }
  });

  it("leaves a literal that clears AA untouched", () => {
    const resolved = resolveHexColor("#1a1a1a", CANVAS);
    expect(resolved.textColor).toBe("#1a1a1a");
    expect(resolved.ratio).toBeCloseTo(contrastOf("#1a1a1a", CANVAS), 6);
    expect(resolved.literalRatio).toBe(resolved.ratio);
  });

  it("darkens #3f8e44 because it measures 4.07:1 on white", () => {
    const resolved = resolveHexColor("#3f8e44", CANVAS);
    expect(resolved.literalRatio).toBeLessThan(WCAG_AA_CONTRAST);
    expect(resolved.textColor).not.toBe("#3f8e44");
    expect(resolved.ratio).toBeGreaterThanOrEqual(WCAG_AA_CONTRAST);
    expect(resolved.ratio).toBeCloseTo(
      contrastOf(resolved.textColor, CANVAS),
      6,
    );
  });

  it("darkens #9AC23C and keeps the literal as the underline colour", () => {
    const resolved = resolveHexColor("#9AC23C", CANVAS);
    expect(resolved.literal).toBe("#9AC23C");
    expect(resolved.literalRatio).toBeLessThan(WCAG_AA_CONTRAST);
    expect(resolved.ratio).toBeGreaterThanOrEqual(WCAG_AA_CONTRAST);
    expect(resolved.textColor).not.toBe("#9ac23c");
  });

  it("ships both extremes: black unchanged at 21:1, white darkened to AA", () => {
    const black = resolveHexColor("#000000", CANVAS);
    expect(black.textColor).toBe("#000000");
    expect(black.ratio).toBeCloseTo(21, 5);
    const white = resolveHexColor("#ffffff", CANVAS);
    expect(white.literalRatio).toBe(1);
    expect(white.textColor).not.toBe("#ffffff");
    expect(white.ratio).toBeGreaterThanOrEqual(WCAG_AA_CONTRAST);
  });

  it("rejects anything that is not a six-digit hex literal", () => {
    for (const value of ["red", "#abc", "#12345", "#1234567", "", undefined]) {
      let error: unknown;
      try {
        resolveHexColor(value, CANVAS);
      } catch (caught) {
        error = caught;
      }
      expect(error, String(value)).toBeInstanceOf(HexColorError);
      expect((error as HexColorError).name).toBe("HexColorError");
      expect((error as HexColorError).code).toBe("invalid-hex");
      expect((error as HexColorError).message).toContain(JSON.stringify(value));
    }
  });

  it("rejects a background that is not a six-digit hex literal", () => {
    expect(() => resolveHexColor("#3f8e44", "white")).toThrowError(
      HexColorError,
    );
    try {
      resolveHexColor("#3f8e44", "white");
    } catch (caught) {
      expect((caught as HexColorError).code).toBe("invalid-background");
    }
  });
});

describe("Hex component", () => {
  it("renders the literal as text underlined in the literal colour", () => {
    const html = renderToStaticMarkup(createElement(Hex, { value: "#9AC23C" }));
    const resolved = resolveHexColor("#9AC23C", CANVAS);
    expect(html).toContain('data-slot="hex-color"');
    expect(html).toContain(">#9AC23C<");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<svg");
    expect(html).toContain(`color:${resolved.textColor}`);
    expect(html).toContain("text-decoration-line:underline");
    expect(html).toContain("text-decoration-color:#9AC23C");
    expect(html).not.toContain("border-bottom");
  });

  it("leaves a literal that clears AA at its own colour", () => {
    const html = renderToStaticMarkup(createElement(Hex, { value: "#000000" }));
    expect(html).toContain("color:#000000");
    expect(html).toContain("text-decoration-color:#000000");
  });

  it("adds the neutral 1px rule when the literal underline would vanish", () => {
    const html = renderToStaticMarkup(createElement(Hex, { value: "#ffffff" }));
    const resolved = resolveHexColor("#ffffff", CANVAS);
    expect(html).toContain(`color:${resolved.textColor}`);
    expect(html).toContain("text-decoration-color:#ffffff");
    expect(html).toContain("border-bottom:1px solid currentColor");
  });

  it("throws the named error instead of rendering nothing for bad input", () => {
    expect(() =>
      renderToStaticMarkup(createElement(Hex, { value: "red" })),
    ).toThrowError(HexColorError);
  });
});

describe("registration", () => {
  it("is importable from an MDX page under the existing docs glob", () => {
    const main = readFileSync(".storybook/main.ts", "utf8");
    expect(main).toContain('"../docs/**/*.mdx"');
    const page = readFileSync("docs/storybook-pages.mdx", "utf8");
    expect(page).toContain('import { Hex } from "./components/Hex"');
    expect(page).toContain("<Hex value=");
  });
});
