import type { ReactNode } from "react";
import type { SearchGuidanceProps } from "../../molecules/search-guidance/types";

const siteHeaderClass = [
  "sticky",
  "top-0",
  "z-[1001]",
  "w-full",
  "border-b",
  "border-border",
  "bg-background",
] as const;

/** Class string for the skip link: hidden until it takes focus. */
export const siteHeaderSkipLinkClass: string = [
  "sr-only",
  "focus:not-sr-only",
  "focus:absolute",
  "focus:left-4",
  "focus:top-4",
  "focus:z-50",
  "focus:bg-background",
  "focus:px-3",
  "focus:py-2",
].join(" ");

/** Class string for the gray utility bar above the navigation. */
export const siteHeaderUtilityClass: string =
  "flex w-full items-center justify-between gap-3 bg-muted px-4 py-2 text-xs text-foreground";

/** Class string for the navigation row that holds the brand slot and the menu triggers. */
export const siteHeaderNavClass: string = "flex flex-col gap-2 p-8";

/** One navigation menu: its identity, trigger label and panel blocks. */
export type SiteHeaderMenuEntry = {
  /** Stable identity of the menu; keys the trigger and its panel. */
  id: string;
  /** Trigger label and accessible name of the panel. The caller supplies the language. */
  label: string;
  /** Panel blocks rendered inside `SiteHeaderMenu`. */
  content: ReactNode;
};

/** One option of the currency select in the utility bar. */
export type SiteHeaderCurrencyOption = {
  value: string;
  label: string;
};

/** Optional currency select of the utility bar. */
export type SiteHeaderCurrency = {
  /** Accessible name of the select. Defaults to `Currency`. */
  label?: string;
  value: string;
  options: readonly SiteHeaderCurrencyOption[];
  onChange?: (value: string) => void;
};

export type SiteHeaderProps = {
  /** Brand slot rendered first in the navigation row. */
  brand: ReactNode;
  /** Menus: one trigger per entry and one panel per entry. */
  menus: readonly SiteHeaderMenuEntry[];
  /** Accessible name of the navigation landmark. */
  navLabel?: string;
  /** Skip link label. The caller supplies the language. */
  skipLabel: string;
  /** Skip link destination, usually the main content id. */
  skipHref: string;
  /** Optional left slot of the utility bar, next to the caller art. */
  utilityCta?: ReactNode;
  /** Optional currency select of the utility bar. */
  currency?: SiteHeaderCurrency;
  /** Optional right slot of the utility bar, typically `SiteHeaderMiniCart`. */
  cart?: ReactNode;
  /** Accessible name of the search button in the utility bar. */
  searchLabel: string;
  /** Search input placeholder and accessible name. */
  placeholder?: string;
  /** Initial query of the search form. */
  initialQuery?: string;
  /** Accessible name of the search submit button. */
  submitLabel?: string;
  /** Accessible name of the search clear button. */
  clearLabel?: string;
  /** Native form action of the search form. */
  action?: string;
  /** Called with the current query when the search form submits. */
  onSubmit?: (query: string) => void;
  /** Guidance groups rendered inside the search panel. */
  guidanceItems: SearchGuidanceProps;
  /** Route identity; any change of this value closes the open panel. */
  routeKey?: string;
  className?: string;
};

/**
 * Class string for the header landmark: sticky at the top with the overlay
 * layer of the panels, carrying the border of the whole header.
 */
export function siteHeaderVariants({
  className,
}: Pick<SiteHeaderProps, "className"> = {}): string {
  return [...siteHeaderClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
