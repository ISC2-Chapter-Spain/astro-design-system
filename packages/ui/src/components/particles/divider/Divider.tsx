import { type DividerProps, dividerClassName } from "./types";

/**
 * Draws a decorative rule with the border token.
 * It is hidden from the accessibility tree. It is not a separator control.
 */
export function Divider({ orientation, className, ...rest }: DividerProps) {
  return (
    <div
      {...rest}
      className={dividerClassName({ orientation, className }).join(" ")}
      style={{ borderColor: "var(--border)" }}
      aria-hidden
    />
  );
}
