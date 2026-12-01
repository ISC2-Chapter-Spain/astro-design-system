import chapterMarkSvg from "./isc2-chapter-mark.svg?raw";
import chapterSpainLockupSvg from "./isc2-chapter-spain-lockup.svg?raw";
import chapterSpainLockupOnDarkSvg from "./isc2-chapter-spain-lockup-on-dark.svg?raw";

/** Strip XML prolog and comments that break some img/data-URI parsers. */
function sanitizeSvg(svg: string): string {
  return svg
    .replace(/<\?xml[^?]*\?>\s*/i, "")
    .replace(/<!--[\s\S]*?-->\s*/g, "")
    .trim();
}

/** UTF-8-safe base64 for Node (tests) and the browser (Storybook). */
function toBase64(value: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(value, "utf8").toString("base64");
  }
  return btoa(unescape(encodeURIComponent(value)));
}

/** Encode an SVG string as a base64 img-safe data URI. */
function svgDataUri(svg: string): string {
  return `data:image/svg+xml;base64,${toBase64(sanitizeSvg(svg))}`;
}

/** Circular chapter emblem. Prefer for compact slots. */
export const chapterMarkLogoSrc = svgDataUri(chapterMarkSvg);

/** EMEA horizontal lockup on light surfaces: [mark] | SPAIN. */
export const chapterSpainLockupLogoSrc = svgDataUri(chapterSpainLockupSvg);

/** EMEA horizontal lockup with white SPAIN for dark surfaces. */
export const chapterSpainLockupOnDarkLogoSrc = svgDataUri(
  chapterSpainLockupOnDarkSvg,
);

/** Default alt for Spain chapter brand marks. Callers may localize. */
export const chapterSpainLogoAlt = "ISC2 Chapter Spain";
