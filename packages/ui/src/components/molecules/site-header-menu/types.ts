import { navigationMenuItemLinkStyle } from "../../atoms/navigation-menu";

const siteHeaderMenuClass = [
  "grid",
  "w-full",
  "gap-5",
  "p-8",
  "md:grid-cols-4",
] as const;

const siteHeaderMenuTitleClass = [
  "text-xs",
  "font-semibold",
  "tracking-wide",
  "text-foreground",
  "uppercase",
] as const;

const siteHeaderMenuColumnClass = [
  "flex",
  "min-w-0",
  "flex-col",
  "items-start",
  "whitespace-nowrap",
] as const;

const siteHeaderMenuHeadingClass = [
  "text-xs",
  "tracking-wide",
  "text-muted-foreground",
  "uppercase",
] as const;

const siteHeaderMenuLinkClass = [
  "block!",
  "whitespace-nowrap",
  "text-inherit!",
] as const;

/** One destination of a mega panel column. The label comes from the caller. */
export type SiteHeaderMenuLink = {
  label: string;
  href: string;
  /** Opens the destination in a new browsing context. */
  external?: boolean;
};

/** One link column of the panel. Omit the heading and the column renders its links alone. */
export type SiteHeaderMenuColumn = {
  /** Group heading. The caller supplies the language. */
  heading?: string;
  items: readonly SiteHeaderMenuLink[];
};

export type SiteHeaderMenuProps = {
  /** Panel title, the first cell of the grid. The caller supplies the language. */
  title: string;
  columns: readonly SiteHeaderMenuColumn[];
  className?: string;
};

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the panel grid: the title cell and one cell per column. */
export function siteHeaderMenuVariants({
  className,
}: Pick<SiteHeaderMenuProps, "className"> = {}): string {
  return join(siteHeaderMenuClass, className);
}

/** Class string for the panel title, at the house eyebrow scale. */
export function siteHeaderMenuTitleVariants(): string {
  return siteHeaderMenuTitleClass.join(" ");
}

/** Class string for one column. The column never wraps a long link. */
export function siteHeaderMenuColumnVariants(): string {
  return siteHeaderMenuColumnClass.join(" ");
}

/** Class string for a column heading, at the reference's eyebrow treatment. */
export function siteHeaderMenuHeadingVariants(): string {
  return siteHeaderMenuHeadingClass.join(" ");
}

/** Class string for a panel link: the house navigation link style, one per row. */
export function siteHeaderMenuLinkVariants(className?: string): string {
  return navigationMenuItemLinkStyle(join(siteHeaderMenuLinkClass, className));
}
