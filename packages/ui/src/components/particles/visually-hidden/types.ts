import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type VisuallyHiddenProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "style" | "aria-hidden"
> & {
  className?: string;
  children?: ReactNode;
};

/**
 * Classes for text that is clipped visually and kept in the accessibility tree.
 * Returns one class per entry.
 */
export function visuallyHiddenClassName({
  className,
}: Pick<VisuallyHiddenProps, "className">): string[] {
  return ["sr-only", className].filter((entry): entry is string =>
    Boolean(entry),
  );
}
