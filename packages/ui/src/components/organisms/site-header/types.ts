const siteHeaderClass = [
  "relative",
  "w-full",
  "border-b",
  "border-border",
  "bg-background",
  "px-4",
  "py-3",
] as const;

/** One destination. The label comes from the caller. */
export type SiteHeaderLink = {
  label: string;
  href: string;
};

/** A navigation item that opens a menu of destinations. */
export type SiteHeaderMenu = {
  label: string;
  items: readonly SiteHeaderLink[];
};

export type SiteHeaderItem = SiteHeaderLink | SiteHeaderMenu;

export type SiteHeaderProps = {
  /** Home destination for the wordmark. */
  homeHref: string;
  /** Chapter name shown as the wordmark. The caller supplies the language. */
  wordmark: string;
  /** Skip link text. The caller supplies the language. */
  skipLabel: string;
  /** Target of the skip link, including the hash. */
  skipHref: string;
  /** Accessible name of the navigation. The caller supplies the language. */
  navLabel: string;
  items: readonly SiteHeaderItem[];
  /** Accessible name of the search field. The caller supplies the language. */
  searchLabel: string;
  /** Search submit text. The caller supplies the language. */
  searchSubmitLabel: string;
  searchPlaceholder?: string;
  /** Called with the current query when search is submitted. */
  onSearch?: (query: string) => void;
  /** Mobile menu button text. The caller supplies the language. */
  menuLabel: string;
  /** Title of the mobile panel. The caller supplies the language. */
  menuTitle: string;
  className?: string;
};

/** Class string for the chapter header. */
export function siteHeaderVariants({
  className,
}: Pick<SiteHeaderProps, "className"> = {}): string {
  return [...siteHeaderClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
