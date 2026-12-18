const linkedInPostCarouselSlideClass = ["w-full", "max-w-xl"] as const;

export type LinkedInPostCarouselSlideProps = {
  /** Id of the square post canvas. Omitted when the caller does not need one. */
  id?: string;
  /** Home destination for the logo. */
  homeHref: string;
  /** Full-bleed slide image source. The caller hosts the asset. */
  imageSrc: string;
  /** Meaningful alt for the slide image. The caller supplies the language. */
  imageAlt: string;
  /** Chapter logo source. The caller hosts the asset. */
  logoSrc: string;
  /** Meaningful alt for the logo. The caller supplies the language. */
  logoAlt: string;
  /** Slide position label such as 1 / 3. The caller supplies the language. */
  slideLabel: string;
  /** Headline in the provisional safe inset. The caller supplies the language. */
  title: string;
  /** Optional supporting line under the title. The caller supplies the language. */
  description?: string;
  className?: string;
};

/** Class string for one LinkedIn carousel slide frame. */
export function linkedInPostCarouselSlideVariants({
  className,
}: Pick<LinkedInPostCarouselSlideProps, "className"> = {}): string {
  return [...linkedInPostCarouselSlideClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

const linkedInPostCarouselSlideCanvasClass = [
  "relative",
  "aspect-square",
  "w-full",
  "max-w-xl",
  "overflow-hidden",
  "bg-background",
  "font-sans",
] as const;

/** Class string for the square post canvas inside the organism. */
export function linkedInPostCarouselSlideCanvasVariants(): string {
  return [...linkedInPostCarouselSlideCanvasClass].join(" ");
}
