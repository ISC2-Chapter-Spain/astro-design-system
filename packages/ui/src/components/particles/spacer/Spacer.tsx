import { type SpacerProps, spacerClassName } from "./types";

/**
 * Reserves empty space on one or both axes.
 * The element is decorative and hidden from the accessibility tree by default.
 */
export function Spacer({
  axis,
  size,
  className,
  ariaHidden = true,
  ...rest
}: SpacerProps) {
  return (
    <div
      {...rest}
      className={spacerClassName({ axis, size, className }).join(" ")}
      aria-hidden={ariaHidden}
    />
  );
}
