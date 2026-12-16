export type PromoBarProps = {
  /** Destination of the card link. */
  href: string;
  /** Heading shown over the image. The caller supplies the language. */
  title: string;
  /** Supporting copy shown below the heading. The caller supplies the language. */
  description: string;
  /** Text shown in the presentational CTA pill. The caller supplies the language. */
  ctaLabel: string;
  /** Background image source. The caller supplies the asset. */
  imageSrc: string;
  /** Alternative text for the image. Pass an empty string when decorative. */
  imageAlt: string;
  /** Optional id for the card anchor. */
  id?: string;
  className?: string;
};

const promoBarClass = [
  "relative",
  "flex",
  "aspect-square",
  "flex-col",
  "justify-end",
  "items-start",
  "px-6",
  "pb-6",
  "border",
  "border-border",
  "bg-muted",
  "text-white",
  "shadow-md",
  "rounded-none",
  "transition-[transform,box-shadow]",
  "duration-500",
  "hover:scale-102",
  "hover:shadow-lg",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "focus-visible:ring-offset-2",
  "motion-reduce:transition-none",
  "motion-reduce:hover:scale-100",
  "motion-reduce:hover:shadow-md",
  "sm:flex-row",
  "sm:items-center",
  "sm:aspect-auto",
  "sm:rounded-lg",
  "sm:px-20",
  "sm:py-16",
  "lg:px-40",
] as const;

/** Class string for the promotional card anchor. */
export function promoBarVariants({
  className,
}: Pick<PromoBarProps, "className"> = {}): string {
  return [...promoBarClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
