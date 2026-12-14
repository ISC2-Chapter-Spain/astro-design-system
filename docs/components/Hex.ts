import { type CSSProperties, createElement } from "react";
import { resolveHexColor, UNDERLINE_VISIBLE_CONTRAST } from "./hex-color";

/** Props of the MDX hex renderer. */
export type HexProps = {
  /** Six-digit hex literal, for example `#3f8e44`. */
  value: string;
  /** Surface the literal is read on. Defaults to the white docs canvas. */
  background?: string;
};

/**
 * Render a hex literal underlined in its own colour on the docs canvas.
 * The text keeps the literal, selects and copies as plain text, and darkens
 * only when the literal does not reach WCAG AA against the background.
 * A literal too close to the canvas for its underline to show, such as
 * `#ffffff`, also draws a 1px rule in the corrected text colour under it.
 */
export function Hex({ value, background = "#ffffff" }: HexProps) {
  const { literal, textColor, literalRatio } = resolveHexColor(
    value,
    background,
  );
  const underlineInvisible = literalRatio < UNDERLINE_VISIBLE_CONTRAST;
  const style: CSSProperties = {
    color: textColor,
    textDecorationLine: "underline",
    textDecorationColor: literal,
    ...(underlineInvisible ? { borderBottom: "1px solid currentColor" } : {}),
  };
  return createElement("code", { "data-slot": "hex-color", style }, literal);
}
