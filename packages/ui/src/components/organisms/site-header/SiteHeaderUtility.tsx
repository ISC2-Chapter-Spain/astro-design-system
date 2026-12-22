import { Button } from "../../atoms/button";
import { Link } from "../../atoms/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../../atoms/select";
import { SheetTrigger } from "../../atoms/sheet";
import { AccountIcon, CartIcon, SearchIcon } from "./SiteHeaderIcons";
import {
  type SiteHeaderUtility,
  siteHeaderUtilityBarClass,
  siteHeaderUtilityCartButtonClass,
  siteHeaderUtilityClass,
  siteHeaderUtilityControlsClass,
  siteHeaderUtilityCurrencyClass,
  siteHeaderUtilityIconButtonClass,
  siteHeaderUtilityIconClass,
  siteHeaderUtilityLinkClass,
  siteHeaderUtilitySearchButtonClass,
} from "./types";

/**
 * The dark utility strip that sits above the header card: register, search,
 * sign in, currency, cart. Every label and every destination comes from the
 * caller. The currency control is the house select atom, so the current value
 * is the combobox text and the option list is a listbox; the value text comes
 * from the option labels, because the atom's own value element only fills in
 * once its option panel has mounted. The cart button reports its busy state
 * while it is disabled, and becomes the trigger of the header's mini cart
 * drawer when the header renders one.
 */
export function SiteHeaderUtilityPanel({
  utility,
  cartTrigger = false,
  className,
}: {
  utility: SiteHeaderUtility;
  cartTrigger?: boolean;
  className?: string;
}) {
  const {
    registerLink,
    searchLabel,
    onSearchOpen,
    signInLink,
    currencyLabel,
    currency,
    currencyOptions,
    onCurrencyChange,
    cartLabel,
    cartDisabled = false,
    onCartOpen,
  } = utility;
  const selectedLabel =
    currencyOptions.find((option) => option.value === currency)?.label ??
    currency;
  const cartButton = (
    <Button
      type="button"
      variant="ghost"
      data-slot="site-header-utility-cart"
      aria-label={cartLabel}
      aria-busy={cartDisabled ? true : undefined}
      disabled={cartDisabled}
      onClick={onCartOpen}
      className={`${siteHeaderUtilityIconButtonClass} ${siteHeaderUtilityCartButtonClass} px-2! hover:rounded-sm! focus-visible:ring-background! disabled:opacity-35! disabled:pointer-events-auto!`}
    >
      <CartIcon />
    </Button>
  );
  return (
    <div
      data-slot="site-header-utility"
      className={[siteHeaderUtilityClass, className]
        .filter((entry): entry is string => Boolean(entry))
        .join(" ")}
    >
      <div
        data-slot="site-header-utility-bar"
        className={siteHeaderUtilityBarClass}
      >
        <div
          data-slot="site-header-utility-controls"
          className={siteHeaderUtilityControlsClass}
        >
          <Link
            data-slot="site-header-utility-register"
            href={registerLink.href}
            underline={false}
            className={`${siteHeaderUtilityLinkClass} text-inherit! focus-visible:ring-background!`}
          >
            {registerLink.label}
          </Link>
          <Button
            type="button"
            variant="ghost"
            data-slot="site-header-utility-search"
            aria-label={searchLabel}
            onClick={(event) => {
              onSearchOpen?.(event.currentTarget);
            }}
            className={`${siteHeaderUtilitySearchButtonClass} hidden! md:inline-flex! px-2! hover:rounded-sm! focus-visible:ring-background!`}
          >
            <SearchIcon
              slot="site-header-utility-search-icon"
              className={siteHeaderUtilityIconClass}
            />
          </Button>
          <Link
            data-slot="site-header-utility-sign-in"
            href={signInLink.href}
            aria-label={signInLink.label}
            underline={false}
            className={`${siteHeaderUtilityIconButtonClass} text-inherit! focus-visible:ring-background!`}
          >
            <AccountIcon />
          </Link>
          <div
            data-slot="site-header-utility-currency"
            className={siteHeaderUtilityCurrencyClass}
          >
            <Select value={currency} onValueChange={onCurrencyChange}>
              <SelectTrigger aria-label={currencyLabel}>
                <span data-slot="select-value">{selectedLabel}</span>
              </SelectTrigger>
              <SelectContent position="popper">
                {currencyOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {cartTrigger ? (
            <SheetTrigger asChild>{cartButton}</SheetTrigger>
          ) : (
            cartButton
          )}
        </div>
      </div>
    </div>
  );
}
