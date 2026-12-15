import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { managerTheme } from "../.storybook/theme";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../packages/ui/src/assets/brand/logo-src";

const themeCss = readFileSync("packages/ui/dist/tokens.theme.css", "utf8");
const managerSource = readFileSync(".storybook/manager.ts", "utf8");
const previewSource = readFileSync(".storybook/preview.ts", "utf8");
const managerHead = readFileSync(".storybook/manager-head.html", "utf8");

function lightToken(name: string): string {
  const match = themeCss.match(
    new RegExp(`--semantic-color-${name}: (#[0-9a-f]{6});`),
  );
  if (!match?.[1]) {
    throw new Error(
      `the generated theme has no light --semantic-color-${name}`,
    );
  }
  return match[1];
}

function relativeLuminance(hex: string): number {
  const channels = [1, 3, 5].map((offset) => {
    const value = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(foreground: string, background: string): number {
  const [light, dark] = [
    relativeLuminance(foreground),
    relativeLuminance(background),
  ].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

describe("storybook manager theme", () => {
  it("maps its surfaces, text, and primary to the shipped light tokens", () => {
    expect(managerTheme.base).toBe("light");
    expect(managerTheme.colorPrimary).toBe(lightToken("primary"));
    expect(managerTheme.appContentBg).toBe(lightToken("background"));
    expect(managerTheme.appBg).toBe(lightToken("muted"));
    expect(managerTheme.appBorderColor).toBe(lightToken("border"));
    expect(managerTheme.textColor).toBe(lightToken("foreground"));
    expect(managerTheme.textMutedColor).toBe(lightToken("muted-foreground"));
  });

  it("keeps manager text readable on the manager surfaces", () => {
    expect(
      contrastRatio(managerTheme.textColor, managerTheme.appContentBg),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(managerTheme.textMutedColor, managerTheme.appContentBg),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(managerTheme.barTextColor, managerTheme.barBg),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("names the brand instead of the stock Storybook title", () => {
    expect(managerTheme.brandTitle).toBe(chapterSpainLogoAlt);
    expect(managerTheme.brandTitle).not.toMatch(/design system/i);
  });

  it("shows the light chapter lockup in the brand area", () => {
    expect(managerTheme.brandImage).toBe(chapterSpainLockupLogoSrc);
    expect(managerTheme.brandImage).not.toBe(chapterSpainLockupOnDarkLogoSrc);
    expect(managerTheme.brandImage).toMatch(/^data:image\/svg\+xml;base64,/);
    expect(managerTheme.brandUrl).toBe("./");
  });

  it("adds the words Design System after the lockup, as one link", () => {
    const selector = `a[title="${managerTheme.brandTitle}"]`;
    expect(managerHead).toContain(selector);
    expect(managerHead).toMatch(/content: "Design System"/);
    expect(managerHead.match(/content: "Design System"/g)?.length).toBe(1);
    const accessibleName = `${managerTheme.brandTitle} Design System`;
    expect(accessibleName).toBe("ISC2 Chapter Spain Design System");
    expect(managerHead).toMatch(
      new RegExp(
        `${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+img\\s*\\{[^}]*height: 22px`,
      ),
    );
  });

  it("applies the theme to the manager and to the Docs chrome", () => {
    expect(managerSource).toMatch(
      /addons\.setConfig\(\{\s*theme:\s*managerTheme\s*\}\)/,
    );
    expect(previewSource).toMatch(/docs:\s*\{\s*theme:\s*managerTheme\s*\}/);
  });
});
