import type { ReactNode } from "react";
import type { SiteHeaderMiniCartProps } from "../site-header-mini-cart";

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

/** Accessible name the currency select falls back to when `currency.label` is omitted. */
export const siteHeaderCurrencyDefaultLabel = "Currency";

/** Props of the mini cart the bar composes: the mini cart props without its `className`. */
export type SiteHeaderUtilityBarCartProps = Omit<
  SiteHeaderMiniCartProps,
  "className"
>;

/** Props of the dark utility tab the header paints above its navigation row. */
export type SiteHeaderUtilityBarProps = {
  /** Optional first item: a design-system `Button` or `Link` that reads on the dark surface. */
  utilityCta?: ReactNode;
  /** Render the currency select and the mini cart. Defaults to `true`. */
  showCart?: boolean;
  /** Search trigger the header injects. It stays hidden below `sm`. */
  search: ReactNode;
  /** Optional currency select, left of the mini cart. */
  currency?: SiteHeaderCurrency;
  /** Mini cart props the bar forwards to the composed `SiteHeaderMiniCart`. */
  cart?: SiteHeaderUtilityBarCartProps;
};

/**
 * Class string for the bar wrapper: an absolutely positioned row at the top
 * edge of the header, right aligned from `sm` and above the navigation.
 */
export const siteHeaderUtilityBarClass: string = [
  "absolute",
  "top-0",
  "z-10",
  "flex",
  "max-sm:left-4",
  "max-sm:right-4",
  "sm:right-12",
  "md:right-16",
].join(" ");

/**
 * Class string for the dark tab itself: bottom rounding only, the dark surface
 * token and the light text the items inherit.
 */
export const siteHeaderUtilityBarSurfaceClass: string = [
  "relative",
  "rounded-b-lg",
  "bg-foreground",
  "text-white-00",
  "max-sm:w-full",
].join(" ");

/** Class string for the item row: space-around with the `max-w-400` cap below `sm`, packed from `sm`. */
export const siteHeaderUtilityBarRowClass: string = [
  "flex",
  "h-full",
  "items-center",
  "justify-around",
  "max-sm:max-w-400",
  "max-sm:mx-auto",
  "sm:justify-normal",
].join(" ");

/** Class string for an item wrapper. The first item carries the reference bottom-left rounding. */
export const siteHeaderUtilityBarItemClass: string =
  "flex h-full items-center first:rounded-bl-lg";

/** Class string for the search item: the reference hides it below `sm`. */
export const siteHeaderUtilityBarSearchItemClass: string =
  "hidden first:rounded-bl-lg sm:block";
