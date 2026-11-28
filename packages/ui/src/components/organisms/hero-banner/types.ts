const heroBannerClass = ["w-full", "bg-secondary", "px-4", "py-10"] as const;

export type HeroBannerProps = {
  /** Id of the title. Generated when omitted. */
  id?: string;
  /** Banner title. The caller supplies the language. */
  title: string;
  /** Supporting text. The caller supplies the language. */
  description: string;
  /** Primary action text. The caller supplies the language. */
  actionLabel: string;
  onAction?: () => void;
  /** Second action text. The caller supplies the language. */
  secondaryLabel?: string;
  onSecondary?: () => void;
  className?: string;
};

/** Class string for the homepage banner. */
export function heroBannerVariants({
  className,
}: Pick<HeroBannerProps, "className"> = {}): string {
  return [...heroBannerClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
