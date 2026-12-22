export type InsightCardProps = {
  /** Destination of the whole card. */
  href: string;
  /** Card title. The caller supplies the language. */
  title: string;
  /** Image slot. The package does not ship story assets. */
  imageSrc: string;
  /** Meaningful description, or an empty string for a decorative image. */
  imageAlt: string;
  /** Formatted date shown to the reader. The caller supplies the language. */
  date: string;
  /** Machine-readable ISO date for the `time` element. */
  dateTime: string;
  /** Optional type shown after the date. The caller supplies the language. */
  category?: string;
  /** Draws the top rule a stacked list of cards shows on small screens. */
  separator?: boolean;
  className?: string;
};

const insightCardBaseClass = [
  "group",
  "flex!",
  "flex-row",
  "space-x-2",
  "rounded-sm",
  "text-inherit!",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "md:flex-col",
  "md:space-x-0",
] as const;

const insightCardSeparatorClass = [
  "border-t",
  "border-border",
  "pt-5",
  "md:border-none",
  "md:pt-0",
] as const;

/** Class string for the insight card. */
export function insightCardVariants({
  separator = false,
  className,
}: Pick<InsightCardProps, "separator" | "className"> = {}): string {
  return [
    ...insightCardBaseClass,
    ...(separator ? insightCardSeparatorClass : []),
    className,
  ]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
