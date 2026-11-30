const linkedInPostSingleImageClass = ["w-full", "max-w-xl"] as const;

export type LinkedInPostSingleImageProps = {
  /** Id of the LinkedInPostShell canvas. Omitted when the caller does not need one. */
  id?: string;
  /** Home destination for the logo. */
  homeHref: string;
  /** Full-bleed post image source. The caller hosts the asset. */
  imageSrc: string;
  /** Meaningful alt for the post image. The caller supplies the language. */
  imageAlt: string;
  /** Chapter logo source. The caller hosts the asset. */
  logoSrc: string;
  /** Meaningful alt for the logo. The caller supplies the language. */
  logoAlt: string;
  /** Headline in the provisional safe inset. The caller supplies the language. */
  title: string;
  /** Optional supporting line under the title. The caller supplies the language. */
  description?: string;
  className?: string;
};

/** Class string for the single-image LinkedIn post frame. */
export function linkedInPostSingleImageVariants({
  className,
}: Pick<LinkedInPostSingleImageProps, "className"> = {}): string {
  return [...linkedInPostSingleImageClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
