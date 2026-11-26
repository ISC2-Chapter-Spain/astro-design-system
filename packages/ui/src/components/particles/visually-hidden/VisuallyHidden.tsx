import { type VisuallyHiddenProps, visuallyHiddenClassName } from "./types";

/**
 * Clips content visually and leaves it available to assistive tech.
 * The element is not aria-hidden.
 */
export function VisuallyHidden({
  className,
  children,
  ...rest
}: VisuallyHiddenProps) {
  return (
    <span
      {...rest}
      className={visuallyHiddenClassName({ className }).join(" ")}
    >
      {children}
    </span>
  );
}
