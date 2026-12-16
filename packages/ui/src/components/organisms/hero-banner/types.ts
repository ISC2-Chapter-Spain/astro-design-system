const heroBannerClass = [
  "w-full",
  "bg-muted",
  "text-foreground",
  "md:flex",
  "md:items-end",
] as const;

export type HeroBannerProps = {
  /** Id of the title. Generated when omitted. */
  id?: string;
  /** Page title. The caller supplies the language. */
  title: string;
  /** Image source for the masthead frame. */
  imageSrc: string;
  /** Image alternative text. Empty string marks the image as decorative. */
  imageAlt: string;
  className?: string;
};

/** Class string for the general page masthead. */
export function heroBannerVariants({
  className,
}: Pick<HeroBannerProps, "className"> = {}): string {
  return [...heroBannerClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
