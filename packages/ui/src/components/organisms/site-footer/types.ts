const siteFooterClass = [
  "w-full",
  "border-t",
  "border-border",
  "bg-background",
  "px-4",
  "py-6",
] as const;

/** One destination in a footer group. The label comes from the caller. */
export type SiteFooterLink = {
  label: string;
  href: string;
};

/** A named set of footer destinations. */
export type SiteFooterGroup = {
  label: string;
  links: readonly SiteFooterLink[];
};

export type SiteFooterProps = {
  /** Accessible name of the footer. The caller supplies the language. */
  label: string;
  groups: readonly SiteFooterGroup[];
  /** Legal line under the groups. The caller supplies the language. */
  legal: string;
  className?: string;
};

/** Class string for the chapter footer. */
export function siteFooterVariants({
  className,
}: Pick<SiteFooterProps, "className"> = {}): string {
  return [...siteFooterClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
