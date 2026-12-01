import chapterMarkSvg from "./isc2-chapter-mark.svg?raw";
import chapterSpainLockupSvg from "./isc2-chapter-spain-lockup.svg?raw";
import chapterSpainLockupOnDarkSvg from "./isc2-chapter-spain-lockup-on-dark.svg?raw";

/** Encode an SVG string as an img-safe data URI. */
function svgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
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
