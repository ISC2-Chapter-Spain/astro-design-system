import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { chapterMarkLogoSrc } from "../packages/ui/src/assets/brand/logo-src";

const markPath = "packages/ui/src/assets/brand/isc2-chapter-mark.svg";
const docsFaviconPath = "apps/docs/public/favicon.svg";
const managerHead = readFileSync(".storybook/manager-head.html", "utf8");
const baseAstro = readFileSync("apps/docs/src/layouts/Base.astro", "utf8");
const astroConfig = readFileSync("apps/docs/astro.config.mjs", "utf8");

const iconLink = /<link\b[^>]*rel="icon"[^>]*>/.exec(managerHead)?.[0];
const href = iconLink ? /href="([^"]+)"/.exec(iconLink)?.[1] : undefined;

describe("chapter favicon", () => {
  it("serves the chapter mark from the Storybook manager head", () => {
    expect(iconLink).toBeDefined();
    expect(iconLink).toContain('type="image/svg+xml"');
    expect(href).toBe(chapterMarkLogoSrc);
    expect(href?.startsWith("data:image/svg+xml;base64,")).toBe(true);
  });

  it("asks the manager for no external icon", () => {
    const requests = [...managerHead.matchAll(/href="([^"]+)"/g)]
      .map((match) => match[1])
      .filter((value) => value && !value.startsWith("data:"));
    expect(requests).toEqual([]);
  });

  it("copies the mark byte for byte into the docs public directory", () => {
    const mark = readFileSync(markPath);
    const copied = readFileSync(docsFaviconPath);
    expect(copied.equals(mark)).toBe(true);
  });

  it("links the favicon from the docs layout under the deployed base", () => {
    const base = /base:\s*"([^"]+)"/.exec(astroConfig)?.[1];
    const site = /site:\s*"([^"]+)"/.exec(astroConfig)?.[1];
    expect(base).toBe("/ds");
    expect(site).toBe("https://www.isc2chapter-spain.com");
    expect(baseAstro).toContain('rel="icon"');
    expect(baseAstro).toContain('type="image/svg+xml"');
    expect(baseAstro).toContain(
      'import.meta.env.BASE_URL.replace(/\\/+$/, "")}/favicon.svg',
    );
    const emitted = `${base?.replace(/\/$/, "")}/favicon.svg`;
    expect(emitted).toBe("/ds/favicon.svg");
    expect(new URL(emitted, site).href).toBe(
      "https://www.isc2chapter-spain.com/ds/favicon.svg",
    );
  });
});
