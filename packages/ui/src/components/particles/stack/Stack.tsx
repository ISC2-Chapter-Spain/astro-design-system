import { type StackProps, stackClassName } from "./types";

/**
 * Lays out direct children in a column or a row.
 * Gap is a spacing-scale step. Nested stacks keep their own gap.
 */
export function Stack({
  direction,
  gap,
  className,
  children,
  ...rest
}: StackProps) {
  return (
    <div
      className={stackClassName({ direction, gap, className }).join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}
