import { expect, test } from "vitest";
import {
  chapterMarkLogoSrc,
  chapterSpainLockupLogoSrc,
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "./logo-src";

test("brand logo sources are svg data URIs", () => {
  for (const src of [
    chapterMarkLogoSrc,
    chapterSpainLockupLogoSrc,
    chapterSpainLockupOnDarkLogoSrc,
  ]) {
    expect(src.startsWith("data:image/svg+xml;base64,")).toBe(true);
    const encoded = src.slice("data:image/svg+xml;base64,".length);
    const svg = Buffer.from(encoded, "base64").toString("utf8");
    expect(svg.startsWith("<svg")).toBe(true);
    expect(svg).not.toContain("<?xml");
    expect(svg).not.toContain("<!--");
  }
  expect(chapterSpainLogoAlt).toBe("ISC2 Chapter Spain");
});
