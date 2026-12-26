import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../../atoms/select";
import { SiteHeaderMiniCart } from "../site-header-mini-cart";
import {
  type SiteHeaderCurrency,
  type SiteHeaderUtilityBarProps,
  siteHeaderCurrencyDefaultLabel,
  siteHeaderUtilityBarClass,
  siteHeaderUtilityBarItemClass,
  siteHeaderUtilityBarRowClass,
  siteHeaderUtilityBarSearchItemClass,
  siteHeaderUtilityBarSurfaceClass,
} from "./types";

/** Currency select of the utility bar: a `select` atom named by `currency.label`. */
function SiteHeaderCurrencySelect({
  currency,
}: {
  currency: SiteHeaderCurrency;
}) {
  const selectedLabel =
    currency.options.find((option) => option.value === currency.value)?.label ??
    currency.value;
  return (
    <div data-slot="site-header-utility-currency" className="flex items-center">
      <Select value={currency.value} onValueChange={currency.onChange}>
        <SelectTrigger
          size="sm"
          className="text-white-00"
          aria-label={currency.label ?? siteHeaderCurrencyDefaultLabel}
        >
          <span data-slot="select-value">{selectedLabel}</span>
        </SelectTrigger>
        <SelectContent position="popper">
          {currency.options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/**
 * The dark utility tab of the header. It floats at the top edge of the header
 * over the navigation row instead of pushing it down: the wrapper is absolute
 * and sits above the nav that follows it in DOM order, right aligned from `sm`
 * and spanning the gutters below `sm`. The tab paints the dark surface token
 * with `white-00` text and rounds only its bottom corners.
 *
 * Items follow the reference order: the optional caller CTA, the search
 * trigger the header injects (hidden below `sm`) and the cart group. The bar
 * owns that group: it renders the optional currency select and composes
 * `SiteHeaderMiniCart` from the mini cart props the caller passes as `cart`,
 * currency first. `showCart` false drops the currency select and the mini cart
 * together. The CTA slot carries no color of its own, so a caller node with
 * its own text color has to read on the dark surface.
 */
export function SiteHeaderUtilityBar({
  utilityCta,
  showCart = true,
  search,
  currency,
  cart,
}: SiteHeaderUtilityBarProps) {
  return (
    <div
      data-slot="site-header-utility-bar"
      className={siteHeaderUtilityBarClass}
    >
      <div
        data-slot="site-header-utility-bar-surface"
        className={siteHeaderUtilityBarSurfaceClass}
      >
        <div
          data-slot="site-header-utility-bar-row"
          className={siteHeaderUtilityBarRowClass}
        >
          {utilityCta == null ? null : (
            <div
              data-slot="site-header-utility-bar-cta"
              className={siteHeaderUtilityBarItemClass}
            >
              {utilityCta}
            </div>
          )}
          <div
            data-slot="site-header-utility-bar-search"
            className={siteHeaderUtilityBarSearchItemClass}
          >
            {search}
          </div>
          {showCart && (currency != null || cart != null) ? (
            <div
              data-slot="site-header-utility-bar-cart"
              className={siteHeaderUtilityBarItemClass}
            >
              {currency == null ? null : (
                <SiteHeaderCurrencySelect currency={currency} />
              )}
              {cart == null ? null : (
                <div
                  data-slot="site-header-utility-cart"
                  className="flex items-center"
                >
                  <SiteHeaderMiniCart {...cart} />
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
