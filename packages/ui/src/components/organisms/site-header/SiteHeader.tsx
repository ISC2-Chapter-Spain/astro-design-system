import { useId } from "react";
import { Button } from "../../atoms/button";
import { Link } from "../../atoms/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../atoms/sheet";
import { NavDropdown } from "../../molecules/nav-dropdown";
import { SearchField } from "../../molecules/search-field";
import { Stack } from "../../particles/stack";
import {
  type SiteHeaderItem,
  type SiteHeaderProps,
  siteHeaderVariants,
} from "./types";

/**
 * Shows the chapter wordmark, navigation, search, and a mobile menu.
 * The wordmark, each label, and the search text come from the caller.
 * The header does not score a page or send a query to a backend.
 */
export function SiteHeader({
  homeHref,
  wordmark,
  skipLabel,
  skipHref,
  navLabel,
  items,
  searchLabel,
  searchSubmitLabel,
  searchPlaceholder,
  onSearch,
  menuLabel,
  menuTitle,
  className,
}: SiteHeaderProps) {
  const searchId = useId();
  return (
    <header
      data-slot="site-header"
      className={siteHeaderVariants({ className })}
    >
      <Link
        href={skipHref}
        variant="foreground"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:px-3 focus:py-2"
      >
        {skipLabel}
      </Link>
      <Stack direction="row" gap={4} className="flex-wrap items-center">
        <Link href={homeHref} variant="foreground" className="shrink-0">
          {wordmark}
        </Link>
        <nav aria-label={navLabel} className="min-w-0 hidden md:block">
          <Stack direction="row" gap={4} className="items-center">
            {items.map((item, index) => (
              <DesktopEntry key={`${item.label}-${index}`} item={item} />
            ))}
          </Stack>
        </nav>
        <SearchField
          id={searchId}
          label={searchLabel}
          submitLabel={searchSubmitLabel}
          placeholder={searchPlaceholder}
          onSearch={onSearch}
          className="hidden max-w-sm md:block"
        />
        <Sheet>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="ml-auto md:hidden"
            >
              {menuLabel}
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
            <SearchField
              id={`${searchId}-menu`}
              label={searchLabel}
              submitLabel={searchSubmitLabel}
              placeholder={searchPlaceholder}
              onSearch={onSearch}
            />
          </SheetContent>
        </Sheet>
      </Stack>
    </header>
  );
}

function DesktopEntry({ item }: { item: SiteHeaderItem }) {
  if ("items" in item) {
    return <NavDropdown label={item.label} items={item.items} />;
  }
  return (
    <Link href={item.href} variant="foreground">
      {item.label}
    </Link>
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
