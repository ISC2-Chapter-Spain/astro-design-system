const homeBannerClass = [
  "flex",
  "w-full",
  "flex-col",
  "overflow-hidden",
  "bg-muted",
  "text-foreground",
  "sm:min-h-144",
  "sm:flex-row",
  "sm:items-center",
  "lg:min-h-192",
] as const;

export type HomeBannerProps = {
  /** Id of the title. Generated when omitted. */
  id?: string;
  /** Small label above the headline. The caller supplies the language. */
  eyebrow?: string;
  /** Page headline. The caller supplies the language. */
  title: string;
  /** Supporting text. The caller supplies the language. Plain text only. */
  description: string;
  /** Image source. Omit to render the text column alone. */
  imageSrc?: string;
  /** Image alternative text. Empty string marks the image as decorative. */
  imageAlt: string;
  /** Primary action text. The caller supplies the language. */
  actionLabel: string;
  /** Primary action destination. Renders an anchor when present. */
  actionHref?: string;
  onAction?: () => void;
  /** Second action text. The caller supplies the language. */
  secondaryLabel?: string;
  /** Second action destination. Renders an anchor when present. */
  secondaryHref?: string;
  onSecondary?: () => void;
  className?: string;
};

/** Class string for the homepage banner. */
export function homeBannerVariants({
  className,
}: Pick<HomeBannerProps, "className"> = {}): string {
  return [...homeBannerClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
