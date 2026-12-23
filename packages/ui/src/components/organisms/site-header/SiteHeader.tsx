import { useRef, useState } from "react";
import { Button } from "../../atoms/button";
import { Link } from "../../atoms/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../../atoms/select";
import { SiteHeaderMenu } from "../site-header-menu";
import { SiteSearch } from "../site-search";
import {
  type SiteHeaderProps,
  siteHeaderNavClass,
  siteHeaderSkipLinkClass,
  siteHeaderUtilityClass,
  siteHeaderVariants,
} from "./types";

/** Decorative magnifier of the utility bar search button. */
function SearchIcon() {
  return (
    <svg
      viewBox="0 0 100 100"
      width="16"
      height="16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-slot="site-header-utility-search-icon"
    >
      <circle cx="43" cy="43" r="25" stroke="currentColor" strokeWidth="8" />
      <path
        d="M61 61 82 82"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * The chapter header. It is a header landmark that stays sticky at the top and
 * carries the border of the whole header. A gray utility bar holds the optional
 * caller CTA on the left and, on the right, the search button, the optional
 * currency select and the optional cart slot. Below it, the navigation row
 * holds the brand slot and one `Button` trigger per menu. The search panel and
 * one menu panel per menu hang inside the same wrapper, absolutely positioned
 * below the navigation row, so opening one overlays the page without growing
 * the header box. Only one panel is open at a time: opening search closes an
 * open menu, opening a menu closes search, and the trigger of the open menu
 * closes it on a second click. Every label, every destination and every menu
 * block come from the caller, so the same header shows Spanish or English.
 */
export function SiteHeader({
  brand,
  menus,
  navLabel,
  skipLabel,
  skipHref,
  utilityCta,
  currency,
  cart,
  searchLabel,
  placeholder,
  initialQuery,
  submitLabel,
  clearLabel,
  action,
  onSubmit,
  guidanceItems,
  routeKey,
  className,
}: SiteHeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);

  function toggleSearch() {
    setOpenMenuId(null);
    setSearchOpen((current) => !current);
  }

  function toggleMenu(id: string) {
    setSearchOpen(false);
    setOpenMenuId((current) => (current === id ? null : id));
  }

  const selectedCurrencyLabel = currency
    ? (currency.options.find((option) => option.value === currency.value)
        ?.label ?? currency.value)
    : undefined;

  return (
    <header
      data-slot="site-header"
      className={siteHeaderVariants({ className })}
    >
      <Link
        href={skipHref}
        variant="foreground"
        className={siteHeaderSkipLinkClass}
      >
        {skipLabel}
      </Link>
      <div data-slot="site-header-body" className="relative">
        <div data-slot="site-header-utility" className={siteHeaderUtilityClass}>
          {utilityCta == null ? null : (
            <div
              data-slot="site-header-utility-cta"
              className="flex min-w-0 items-center"
            >
              {utilityCta}
            </div>
          )}
          <div
            data-slot="site-header-utility-controls"
            className="ml-auto flex items-center gap-2"
          >
            <Button
              ref={searchTriggerRef}
              type="button"
              variant="ghost"
              size="icon"
              data-slot="site-header-utility-search"
              aria-label={searchLabel}
              aria-expanded={searchOpen}
              onClick={toggleSearch}
            >
              <SearchIcon />
            </Button>
            {currency ? (
              <div
                data-slot="site-header-utility-currency"
                className="flex items-center"
              >
                <Select
                  value={currency.value}
                  onValueChange={currency.onChange}
                >
                  <SelectTrigger
                    size="sm"
                    aria-label={currency.label ?? "Currency"}
                  >
                    <span data-slot="select-value">
                      {selectedCurrencyLabel}
                    </span>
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
            ) : null}
            {cart == null ? null : (
              <div
                data-slot="site-header-utility-cart"
                className="flex items-center"
              >
                {cart}
              </div>
            )}
          </div>
        </div>
        <nav
          data-slot="site-header-nav"
          aria-label={navLabel}
          className={siteHeaderNavClass}
        >
          <div data-slot="site-header-brand" className="flex items-center">
            {brand}
          </div>
          {menus.map((menu) => (
            <Button
              key={menu.id}
              type="button"
              variant="siteHeaderMenuTrigger"
              data-slot="site-header-menu-trigger"
              aria-expanded={openMenuId === menu.id}
              onClick={() => {
                toggleMenu(menu.id);
              }}
            >
              {menu.label}
            </Button>
          ))}
        </nav>
        <SiteSearch
          open={searchOpen}
          onOpenChange={(next) => {
            setSearchOpen(next);
          }}
          routeKey={routeKey}
          triggerRef={searchTriggerRef}
          placeholder={placeholder}
          initialQuery={initialQuery}
          submitLabel={submitLabel}
          clearLabel={clearLabel}
          action={action}
          onSubmit={onSubmit}
          guidanceItems={guidanceItems}
        />
        {menus.map((menu) => (
          <SiteHeaderMenu
            key={menu.id}
            label={menu.label}
            open={openMenuId === menu.id}
            onOpenChange={(next) => {
              setOpenMenuId(next ? menu.id : null);
            }}
            routeKey={routeKey}
          >
            {menu.content}
          </SiteHeaderMenu>
        ))}
      </div>
    </header>
  );
}
