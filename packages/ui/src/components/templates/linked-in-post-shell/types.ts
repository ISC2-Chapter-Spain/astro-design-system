import type { ReactNode } from "react";

const linkedInPostShellClass = [
  "relative",
  "aspect-square",
  "w-full",
  "max-w-xl",
  "overflow-hidden",
  "bg-background",
  "font-sans",
] as const;

export type LinkedInPostShellProps = {
  /** Id of the canvas. Omitted when the caller does not need one. */
  id?: string;
  /** Full-bleed image or slide. The caller supplies the media. */
  media?: ReactNode;
  /** Inset region. The caller supplies the marks that must stay inside the frame. */
  safe?: ReactNode;
  className?: string;
};

/** Class string for the LinkedIn post frame. */
export function linkedInPostShellVariants({
  className,
}: Pick<LinkedInPostShellProps, "className"> = {}): string {
  return [...linkedInPostShellClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
