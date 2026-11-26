import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** Integer steps of the spacing scale. `gap-N` is N times `--spacing`. */
export const stackGaps = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24] as const;

export type StackGap = (typeof stackGaps)[number];

export type StackDirection = "column" | "row";

export const stackGapClass: Record<StackGap, string> = {
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
  10: "gap-10",
  12: "gap-12",
  16: "gap-16",
  20: "gap-20",
  24: "gap-24",
};

export const stackDirectionClass: Record<StackDirection, string> = {
  column: "flex-col",
  row: "flex-row",
};

export type StackProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "style" | "children"
> & {
  /** Main axis. Defaults to a column. */
  direction?: StackDirection;
  /** Space between direct children, as a spacing-scale step. Defaults to 4. */
  gap?: StackGap;
  className?: string;
  children?: ReactNode;
};

/**
 * Layout classes for a stack. Gap is CSS `gap`, so a nested stack keeps its own step.
 * Returns one class per entry. Rejects a gap or direction that is not on the scale.
 */
export function stackClassName({
  direction = "column",
  gap = 4,
  className,
}: Pick<StackProps, "direction" | "gap" | "className">): string[] {
  const gapClass = stackGapClass[gap];
  if (!gapClass) {
    throw new Error(`Stack gap ${gap} is not a spacing-scale step.`);
  }
  const directionClass = stackDirectionClass[direction];
  if (!directionClass) {
    throw new Error(`Stack direction ${direction} is not supported.`);
  }
  return ["flex", directionClass, gapClass, className].filter(
    (entry): entry is string => Boolean(entry),
  );
}
