/** One destination of a titled vertical link list in a header menu. */
export type SiteHeaderTextSubmenuLink = {
  label: string;
  href: string;
};

export type SiteHeaderTextSubmenuProps = {
  /** Block title, rendered as an uppercase level-two heading. The caller supplies the language. */
  title: string;
  /** Plain destinations, rendered in the given order. */
  links: readonly SiteHeaderTextSubmenuLink[];
  className?: string;
};

export const siteHeaderTextSubmenuClass = ["flex", "flex-col"] as const;

export const siteHeaderTextSubmenuTitleClass = [
  "text-xs",
  "tracking-wide",
  "text-muted-foreground",
  "uppercase",
] as const;

export const siteHeaderTextSubmenuListClass = ["flex", "flex-col"] as const;

export const siteHeaderTextSubmenuLinkClass = [
  "block!",
  "w-full",
  "rounded",
  "px-0!",
  "py-1!",
  "text-left",
  "hover:text-link-blue",
  "focus-visible:ring-primary!",
] as const;

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the block: a vertical column that grows with its grid cell. */
export function siteHeaderTextSubmenuVariants({
  className,
}: Pick<SiteHeaderTextSubmenuProps, "className"> = {}): string {
  return join(siteHeaderTextSubmenuClass, className);
}

/** Class string for the title, at the house eyebrow scale. */
export function siteHeaderTextSubmenuTitleVariants(): string {
  return siteHeaderTextSubmenuTitleClass.join(" ");
}

/** Class string for the vertical list. */
export function siteHeaderTextSubmenuListVariants(): string {
  return siteHeaderTextSubmenuListClass.join(" ");
}

/** Class string for one link: plain row with the blue hover and the primary focus ring. */
export function siteHeaderTextSubmenuLinkVariants(): string {
  return siteHeaderTextSubmenuLinkClass.join(" ");
}
