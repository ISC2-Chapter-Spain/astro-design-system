import type { ComponentPropsWithoutRef } from "react";

const imageBaseClass = ["block", "max-w-full"] as const;

/** Props for a plain image. `src` and `alt` are required; an empty `alt` marks a decorative image. */
export type ImageProps = Omit<ComponentPropsWithoutRef<"img">, "style"> & {
  src: string;
  alt: string;
  className?: string;
};

/** Class string for an image. The call shape matches the sibling atoms. */
export function imageVariants({
  className,
}: Pick<ImageProps, "className"> = {}): string {
  return [...imageBaseClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
