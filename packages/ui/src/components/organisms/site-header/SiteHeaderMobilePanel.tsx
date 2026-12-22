import { useId, useState } from "react";
import { Button } from "../../atoms/button";
import { Link } from "../../atoms/link";
import { externalLinkAttributes } from "../../atoms/link/types";
import { navigationMenuItemLinkStyle } from "../../atoms/navigation-menu";
import { SheetClose, SheetContent, SheetTitle } from "../../atoms/sheet";
import { SiteHeaderBrand } from "./SiteHeaderBrand";
import { ChevronIcon, CloseIcon } from "./SiteHeaderIcons";
import {
  type SiteHeaderItem,
  type SiteHeaderLink,
  type SiteHeaderMenuItem,
  siteHeaderMobilePanelChevronClass,
  siteHeaderMobilePanelChildrenClass,
  siteHeaderMobilePanelClass,
  siteHeaderMobilePanelHeaderClass,
  siteHeaderMobilePanelItemClass,
  siteHeaderMobilePanelListClass,
  siteHeaderMobilePanelRowClass,
  siteHeaderToggleIconClass,
} from "./types";

/**
 * The navigation panel of a narrow viewport. It carries the brand row and its
 * own close control, and renders the item list once. A row with children is a
 * disclosure that reveals them inline; every row uses the desktop row's
 * trigger styling.
 */
export function SiteHeaderMobilePanel({
  homeHref,
  wordmark,
  logoSrc,
  logoAlt,
  navLabel,
  menuLabel,
  menuTitle,
  items,
}: {
  homeHref: string;
  wordmark?: string;
  logoSrc?: string;
  logoAlt?: string;
  navLabel: string;
  menuLabel: string;
  menuTitle: string;
  items: readonly SiteHeaderItem[];
}) {
  return (
    <SheetContent
      side="top"
      padded={false}
      hideClose
      closeLabel={menuLabel}
      className={siteHeaderMobilePanelClass}
    >
      <SheetTitle className="sr-only">{menuTitle}</SheetTitle>
      <div className={siteHeaderMobilePanelHeaderClass}>
        <SiteHeaderBrand
          homeHref={homeHref}
          wordmark={wordmark}
          logoSrc={logoSrc}
          logoAlt={logoAlt}
        />
        <SheetClose asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={menuLabel}
            aria-expanded
          >
            <CloseIcon className={siteHeaderToggleIconClass} />
          </Button>
        </SheetClose>
      </div>
      <nav aria-label={navLabel} className={siteHeaderMobilePanelListClass}>
        {items.map((item, index) => (
          <MobileEntry key={`${item.label}-${index}`} item={item} />
        ))}
      </nav>
    </SheetContent>
  );
}

function MobileEntry({ item }: { item: SiteHeaderItem }) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  if ("columns" in item) {
    const links = flattenMenuItem(item);
    return (
      <>
        <div className={siteHeaderMobilePanelRowClass}>
          <Button
            type="button"
            variant="ghost"
            data-slot="site-header-mobile-trigger"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            className={`${navigationMenuItemLinkStyle(siteHeaderMobilePanelItemClass)} flex! h-auto! justify-between! px-3! hover:rounded-sm!`}
            onClick={() => {
              setOpen((current) => !current);
            }}
          >
            <span>{item.label}</span>
            <ChevronIcon className={siteHeaderMobilePanelChevronClass(open)} />
          </Button>
        </div>
        {open ? (
          <ul id={listId} className={siteHeaderMobilePanelChildrenClass}>
            {links.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  variant="foreground"
                  target={child.external ? "_blank" : undefined}
                >
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </>
    );
  }

  return (
    <div className={siteHeaderMobilePanelRowClass}>
      <Link
        data-slot="site-header-link"
        href={item.href}
        underline={false}
        className={`${navigationMenuItemLinkStyle(siteHeaderMobilePanelItemClass)} flex! text-inherit!`}
        {...externalLinkAttributes(item.external)}
      >
        {item.label}
      </Link>
    </div>
  );
}

/**
 * The nested list of a grouped mega menu is not designed yet, so the mobile
 * panel lists every column link under the item's own row until it is.
 */
function flattenMenuItem(item: SiteHeaderMenuItem): readonly SiteHeaderLink[] {
  return item.columns.flatMap((column) => column.items);
}
