import type { ComponentPropsWithoutRef } from "react";

export const separatorOrientationNames = ["horizontal", "vertical"] as const;

export type SeparatorOrientation = (typeof separatorOrientationNames)[number];

const separatorBaseClass = [
  "shrink-0",
  "bg-border",
  "data-[orientation=horizontal]:h-px",
  "data-[orientation=horizontal]:w-full",
  "data-[orientation=vertical]:h-full",
  "data-[orientation=vertical]:w-px",
] as const;

export type SeparatorProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "style" | "role"
> & {
  /** Which axis the rule follows. Defaults to horizontal. */
  orientation?: SeparatorOrientation;
  /**
   * When true, the rule is removed from the accessibility tree.
   * When false, the element is a separator.
   */
  decorative?: boolean;
  className?: string;
};

/**
 * Layout classes for a separator. Color is the border token.
 * Both axes stay in the class string. Radix sets `data-orientation`.
 * Rejects an orientation that is not horizontal or vertical.
 */
export function separatorVariants({
  orientation = "horizontal",
  className,
}: Pick<SeparatorProps, "orientation" | "className">): string {
  if (orientation !== "horizontal" && orientation !== "vertical") {
    throw new Error(`Separator orientation ${orientation} is not supported.`);
  }
  return [...separatorBaseClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
