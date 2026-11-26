import { type SkeletonProps, skeletonClassName } from "./types";

/**
 * Shows a muted loading placeholder.
 * It is hidden from assistive tech by default so a parent can own the announcement.
 */
export function Skeleton({
  size,
  rounded,
  className,
  ariaHidden = true,
  ...rest
}: SkeletonProps) {
  return (
    <div
      {...rest}
      data-slot="skeleton"
      className={skeletonClassName({ size, rounded, className }).join(" ")}
      style={{ backgroundColor: "var(--muted)" }}
      aria-hidden={ariaHidden}
    />
  );
}
