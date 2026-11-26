import type { ComponentPropsWithoutRef } from "react";

/** Integer steps of the spacing scale. `w-N` and `h-N` are N times `--spacing`. */
export const spacerSizes = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24] as const;

export type SpacerSize = (typeof spacerSizes)[number];

export type SpacerAxis = "vertical" | "horizontal" | "both";

export const spacerScaleClass: Record<
  SpacerSize,
  { width: string; height: string }
> = {
  1: { width: "w-1", height: "h-1" },
  2: { width: "w-2", height: "h-2" },
  3: { width: "w-3", height: "h-3" },
  4: { width: "w-4", height: "h-4" },
  5: { width: "w-5", height: "h-5" },
  6: { width: "w-6", height: "h-6" },
  8: { width: "w-8", height: "h-8" },
  10: { width: "w-10", height: "h-10" },
  12: { width: "w-12", height: "h-12" },
  16: { width: "w-16", height: "h-16" },
  20: { width: "w-20", height: "h-20" },
  24: { width: "w-24", height: "h-24" },
};

export type SpacerProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "style" | "children"
> & {
  /** Which axes receive `size`. The other axis collapses. Defaults to vertical. */
  axis?: SpacerAxis;
  /** Space on the chosen axes, as a spacing-scale step. Defaults to 4. */
  size?: SpacerSize;
  className?: string;
  /** Hide the spacer from the accessibility tree. Defaults to true. */
  ariaHidden?: boolean;
};

/**
 * Layout classes for a spacer. The sized axis uses a spacing-scale utility.
 * The collapsed axis is `w-0` or `h-0`. Returns one class per entry.
 */
export function spacerClassName({
  axis = "vertical",
  size = 4,
  className,
}: Pick<SpacerProps, "axis" | "size" | "className">): string[] {
  const scale = spacerScaleClass[size];
  if (!scale) {
    throw new Error(`Spacer size ${size} is not a spacing-scale step.`);
  }
  const axisClass =
    axis === "vertical"
      ? ["w-0", scale.height]
      : axis === "horizontal"
        ? [scale.width, "h-0"]
        : axis === "both"
          ? [scale.width, scale.height]
          : null;
  if (!axisClass) {
    throw new Error(`Spacer axis ${axis} is not supported.`);
  }
  return ["shrink-0", "grow-0", ...axisClass, className].filter(
    (entry): entry is string => Boolean(entry),
  );
}
