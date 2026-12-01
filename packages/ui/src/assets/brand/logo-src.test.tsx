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
    expect(src.startsWith("data:image/svg+xml")).toBe(true);
    expect(decodeURIComponent(src)).toContain("<svg");
  }
  expect(chapterSpainLogoAlt).toBe("ISC2 Chapter Spain");
});
