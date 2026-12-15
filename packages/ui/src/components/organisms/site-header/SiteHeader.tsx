import { useState } from "react";
import { Button } from "../../atoms/button";
import { Link } from "../../atoms/link";
import { navigationMenuItemLinkStyle } from "../../atoms/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../atoms/sheet";
import { NavDropdown } from "../../molecules/nav-dropdown";
import { Stack } from "../../particles/stack";
import { SiteSearchForm } from "../site-search-form";
import {
  type SiteHeaderItem,
  type SiteHeaderProps,
  siteHeaderBrandVariants,
  siteHeaderIconClass,
  siteHeaderLogoClass,
  siteHeaderMobileControlsClass,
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
 * each label, and the search text come from the caller. The card floats over
 * the page, so a consumer whose layout does not reserve space adds a top offset
 * to the content below it. The header does not score a page or send a query to
 * a backend.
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
  className,
}: SiteHeaderProps) {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  return (
    <header
      data-slot="site-header"
      className={siteHeaderVariants({ sticky, className })}
    >
      <Link href={skipHref} variant="foreground" className={skipLinkClass}>
        {skipLabel}
      </Link>
      <Stack direction="row" gap={4} className="flex-wrap items-center">
        <HeaderBrand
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
            className="flex-nowrap"
          />
          <Sheet>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={menuLabel}
                className="md:hidden"
              >
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>{menuTitle}</SheetTitle>
              </SheetHeader>
              <nav aria-label={navLabel}>
                <Stack gap={3}>
                  {items.map((item, index) => (
                    <MenuEntry key={`${item.label}-${index}`} item={item} />
                  ))}
                </Stack>
              </nav>
            </SheetContent>
          </Sheet>
        </Stack>
      </Stack>
    </header>
  );
}

function HeaderBrand({
  homeHref,
  wordmark,
  logoSrc,
  logoAlt,
}: {
  homeHref: string;
  wordmark?: string;
  logoSrc?: string;
  logoAlt?: string;
}) {
  if (!logoSrc) {
    if (!wordmark) {
      return null;
    }
    return (
      <Link href={homeHref} variant="foreground" className="shrink-0">
        {wordmark}
      </Link>
    );
  }
  return (
    <a
      data-slot="site-header-logo"
      href={homeHref}
      className={siteHeaderBrandVariants()}
    >
      <img
        src={logoSrc}
        alt={logoAlt ?? wordmark ?? ""}
        className={siteHeaderLogoClass}
      />
    </a>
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
    >
      {item.label}
    </a>
  );
}

function MenuEntry({ item }: { item: SiteHeaderItem }) {
  if ("items" in item) {
    return (
      <Stack gap={2}>
        <p className="text-sm font-medium text-foreground">{item.label}</p>
        {item.items.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            variant="foreground"
            className="pl-4"
          >
            {child.label}
          </Link>
        ))}
      </Stack>
    );
  }
  return (
    <Link href={item.href} variant="foreground">
      {item.label}
    </Link>
  );
}

function SearchIcon() {
  return (
    <svg
      data-slot="site-header-search-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={siteHeaderIconClass}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      data-slot="site-header-menu-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={siteHeaderIconClass}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path d="M4 7h16" />
      <path d="M4 17h16" />
    </svg>
  );
}
