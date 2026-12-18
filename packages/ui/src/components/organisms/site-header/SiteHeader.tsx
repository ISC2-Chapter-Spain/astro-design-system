import { useState } from "react";
import { Button } from "../../atoms/button";
import { Link } from "../../atoms/link";
import { externalLinkAttributes } from "../../atoms/link/types";
import { navigationMenuItemLinkStyle } from "../../atoms/navigation-menu";
import { Sheet, SheetTrigger } from "../../atoms/sheet";
import { NavDropdown } from "../../molecules/nav-dropdown";
import { Stack } from "../../particles/stack";
import { SiteSearchForm } from "../site-search-form";
import { SiteHeaderBrand } from "./SiteHeaderBrand";
import { CloseIcon, MenuIcon, SearchIcon } from "./SiteHeaderIcons";
import { SiteHeaderMiniCartPanel } from "./SiteHeaderMiniCart";
import { SiteHeaderMobilePanel } from "./SiteHeaderMobilePanel";
import { SiteHeaderUtilityPanel } from "./SiteHeaderUtility";
import {
  type SiteHeaderItem,
  type SiteHeaderProps,
  siteHeaderMobileControlsClass,
  siteHeaderToggleIconClass,
  siteHeaderVariants,
} from "./types";

const skipLinkClass = [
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

/**
 * Shows the chapter brand, the navigation, and the right-hand controls as an
 * inset floating card. Search is the magnifier that opens the `SiteSearchForm`
 * panel; there is no inline search in the bar. The logo source, the wordmark,
 * each label, and the search text come from the caller. An optional dark
 * utility strip hangs above the card: with it, the strip magnifier is the only
 * search control from `md` up and the card keeps its trigger below `md`. The
 * card floats over the page, so a consumer whose layout does not reserve space
 * adds a top offset to the content below it. With `miniCart` the strip's cart
 * button opens the right-hand drawer. Below `md` the navigation toggle opens a
 * top panel that is flush with the viewport edges and scrolls on a narrow
 * screen, and returns to the card geometry from `sm` up. The header does not
 * score a page or send a query to a backend.
 */
export function SiteHeader({
  homeHref,
  wordmark,
  logoSrc,
  logoAlt,
  skipLabel,
  skipHref,
  navLabel,
  items,
  searchLabel,
  searchSubmitLabel,
  searchPlaceholder,
  onSearch,
  searchTriggerLabel,
  searchCloseLabel,
  sticky,
  menuLabel,
  menuTitle,
  utility,
  miniCart,
  className,
}: SiteHeaderProps) {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  return (
    <header
      data-slot="site-header"
      className={siteHeaderVariants({ sticky, className })}
    >
      <Sheet>
        <Link href={skipHref} variant="foreground" className={skipLinkClass}>
          {skipLabel}
        </Link>
        {utility ? (
          <SiteHeaderUtilityPanel
            utility={utility}
            cartTrigger={Boolean(miniCart)}
          />
        ) : null}
        <Stack direction="row" gap={4} className="flex-wrap items-center">
          <SiteHeaderBrand
            homeHref={homeHref}
            wordmark={wordmark}
            logoSrc={logoSrc}
            logoAlt={logoAlt}
          />
          <nav aria-label={navLabel} className="min-w-0 hidden md:block">
            <Stack direction="row" gap={1} className="items-center">
              {items.map((item, index) => (
                <DesktopEntry
                  key={`${item.label}-${index}`}
                  item={item}
                  open={openMenu === index}
                  onOpenChange={(next) => {
                    setOpenMenu(next ? index : null);
                  }}
                />
              ))}
            </Stack>
          </nav>
          <Stack
            direction="row"
            gap={6}
            className={siteHeaderMobileControlsClass}
          >
            <SiteSearchForm
              triggerLabel={searchTriggerLabel ?? searchLabel}
              triggerIcon={<SearchIcon />}
              closeLabel={searchCloseLabel ?? searchTriggerLabel ?? searchLabel}
              label={searchLabel}
              submitLabel={searchSubmitLabel}
              placeholder={searchPlaceholder}
              onSearch={onSearch}
              className={utility ? "flex-nowrap md:hidden" : "flex-nowrap"}
            />
            <Sheet open={mobilePanelOpen} onOpenChange={setMobilePanelOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={menuLabel}
                  className="md:hidden"
                >
                  {mobilePanelOpen ? (
                    <CloseIcon className={siteHeaderToggleIconClass} />
                  ) : (
                    <MenuIcon className={siteHeaderToggleIconClass} />
                  )}
                </Button>
              </SheetTrigger>
              <SiteHeaderMobilePanel
                homeHref={homeHref}
                wordmark={wordmark}
                logoSrc={logoSrc}
                logoAlt={logoAlt}
                navLabel={navLabel}
                menuLabel={menuLabel}
                menuTitle={menuTitle}
                items={items}
              />
            </Sheet>
          </Stack>
        </Stack>
        {miniCart ? <SiteHeaderMiniCartPanel miniCart={miniCart} /> : null}
      </Sheet>
    </header>
  );
}

function DesktopEntry({
  item,
  open,
  onOpenChange,
}: {
  item: SiteHeaderItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if ("columns" in item) {
    return (
      <NavDropdown
        label={item.label}
        title={item.title}
        columns={item.columns}
        open={open}
        onOpenChange={onOpenChange}
      />
    );
  }
  if ("items" in item) {
    return (
      <NavDropdown
        label={item.label}
        items={item.items}
        open={open}
        onOpenChange={onOpenChange}
      />
    );
  }
  return (
    <a
      data-slot="site-header-link"
      href={item.href}
      className={navigationMenuItemLinkStyle()}
      {...externalLinkAttributes(item.external)}
    >
      {item.label}
    </a>
  );
}
