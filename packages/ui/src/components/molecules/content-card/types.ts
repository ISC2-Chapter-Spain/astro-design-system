import type { BadgeVariant } from "../../atoms/badge";

const contentCardClass = ["block", "w-full", "max-w-sm"] as const;

export type ContentCardProps = {
  /** Short category. The caller supplies the language. */
  badge: string;
  /** Badge style. Defaults to the secondary fill. */
  badgeVariant?: BadgeVariant;
  /** Heading text. The caller supplies the language. */
  title: string;
  /** Supporting text. The caller supplies the language. */
  text: string;
  href: string;
  /** Link text. The caller supplies the language. */
  linkLabel: string;
  className?: string;
};

/** Class string for the content card. */
export function contentCardVariants({
  className,
}: Pick<ContentCardProps, "className"> = {}): string {
  return [...contentCardClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
