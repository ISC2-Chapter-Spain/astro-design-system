import type { ComponentPropsWithoutRef } from "react";

export type DividerOrientation = "horizontal" | "vertical";

export type DividerProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "style" | "children" | "role"
> & {
  /** Which edge draws the rule. Defaults to a horizontal rule. */
  orientation?: DividerOrientation;
  className?: string;
};

/**
 * Layout classes for a decorative rule. Color is the border token.
 * Returns one class per entry. Rejects an orientation that is not horizontal or vertical.
 */
export function dividerClassName({
  orientation = "horizontal",
  className,
}: Pick<DividerProps, "orientation" | "className">): string[] {
  const axis =
    orientation === "horizontal"
      ? ["w-full", "border-t"]
      : orientation === "vertical"
        ? ["h-full", "border-s"]
        : null;
  if (!axis) {
    throw new Error(`Divider orientation ${orientation} is not supported.`);
  }
  return ["shrink-0", ...axis, "border-border", className].filter(
    (entry): entry is string => Boolean(entry),
  );
}
