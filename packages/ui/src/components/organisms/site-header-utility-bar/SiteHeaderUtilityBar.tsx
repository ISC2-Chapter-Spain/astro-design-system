import {
  type SiteHeaderUtilityBarProps,
  siteHeaderUtilityBarClass,
  siteHeaderUtilityBarItemClass,
  siteHeaderUtilityBarRowClass,
  siteHeaderUtilityBarSearchItemClass,
  siteHeaderUtilityBarSurfaceClass,
} from "./types";

/**
 * The dark utility tab of the header. It floats at the top edge of the header
 * over the navigation row instead of pushing it down: the wrapper is absolute
 * and sits above the nav that follows it in DOM order, right aligned from `sm`
 * and spanning the gutters below `sm`. The tab paints the dark surface token
 * with `white-00` text and rounds only its bottom corners.
 *
 * Items follow the reference order: the optional caller CTA, the search
 * trigger the header injects (hidden below `sm`) and the cart group holding
 * the currency select and the mini cart trigger. `showCart` false drops that
 * whole group. The CTA slot carries no color of its own, so a caller node with
 * its own text color has to read on the dark surface.
 */
export function SiteHeaderUtilityBar({
  utilityCta,
  showCart = true,
  search,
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
          {showCart && cart != null ? (
            <div
              data-slot="site-header-utility-bar-cart"
              className={siteHeaderUtilityBarItemClass}
            >
              {cart}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
