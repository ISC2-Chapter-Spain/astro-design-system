import type { ComponentPropsWithoutRef } from "react";

/** Footprints built from the spacing scale. `30` is not a step, so title and card stay on `24`. */
export const skeletonSizes = [
  "text",
  "title",
  "avatar",
  "thumbnail",
  "card",
] as const;

export type SkeletonSize = (typeof skeletonSizes)[number];

export type SkeletonRounded = "none" | "sm" | "md" | "lg" | "full";

export const skeletonSizeClass: Record<SkeletonSize, readonly string[]> = {
  text: ["h-4", "w-24"],
  title: ["h-8", "w-24"],
  avatar: ["h-12", "w-12"],
  thumbnail: ["h-24", "w-24"],
  card: ["h-24", "w-full"],
};

export const skeletonRoundedClass: Record<SkeletonRounded, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

export type SkeletonProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "style" | "children"
> & {
  /** Placeholder footprint. Defaults to a short text line. */
  size?: SkeletonSize;
  /** Corner radius. Defaults to md. */
  rounded?: SkeletonRounded;
  className?: string;
  /** Hide the placeholder from the accessibility tree. Defaults to true. */
  ariaHidden?: boolean;
};

/**
 * Layout classes for a loading placeholder. Color is the muted token.
 * Returns one class per entry. Rejects a size or radius that is not in the set.
 */
export function skeletonClassName({
  size = "text",
  rounded = "md",
  className,
}: Pick<SkeletonProps, "size" | "rounded" | "className">): string[] {
  const footprint = skeletonSizeClass[size];
  if (!footprint) {
    throw new Error(`Skeleton size ${size} is not supported.`);
  }
  const radius = skeletonRoundedClass[rounded];
  if (!radius) {
    throw new Error(`Skeleton radius ${rounded} is not supported.`);
  }
  return [
    "block",
    "shrink-0",
    "animate-pulse",
    "bg-muted",
    ...footprint,
    radius,
    className,
  ].filter((entry): entry is string => Boolean(entry));
}
