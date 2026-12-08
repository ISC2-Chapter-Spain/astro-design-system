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
  /** Home destination for the brand lockup. */
  homeHref: string;
  /**
   * Chapter name shown as the wordmark when no logo source is set. It also
   * names the home link of a logo that carries no alt text.
   */
  wordmark?: string;
  /** Image source of the chapter logo, supplied by the caller. */
  logoSrc?: string;
  /**
   * Alt text of the logo. Omit it for a decorative logo; the home link then
   * takes the wordmark as its name.
   */
  logoAlt?: string;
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
  /**
   * Accessible name of the search icon that opens the search panel on narrow
   * viewports. Falls back to the search label.
   */
  searchTriggerLabel?: string;
  /** Accessible name of the navigation toggle. The caller supplies the language. */
  menuLabel: string;
  /** Title of the mobile menu panel. The caller supplies the language. */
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

const brandLinkClass = [
  "inline-flex",
  "shrink-0",
  "items-center",
  "rounded-sm",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
] as const;

const logoClass = ["h-7", "w-auto"] as const;

const iconClass = ["size-5"] as const;

const mobileControlsClass = [
  "ml-auto",
  "flex",
  "items-center",
  "gap-1",
  "md:hidden",
] as const;

/** Class string for the home link around the logo. */
export function siteHeaderBrandVariants({
  className,
}: {
  className?: string;
} = {}): string {
  return [...brandLinkClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the logo image. */
export const siteHeaderLogoClass: string = logoClass.join(" ");

/** Class string for the mobile icon glyphs. */
export const siteHeaderIconClass: string = iconClass.join(" ");

/** Class string for the row of mobile icon controls. */
export const siteHeaderMobileControlsClass: string =
  mobileControlsClass.join(" ");
