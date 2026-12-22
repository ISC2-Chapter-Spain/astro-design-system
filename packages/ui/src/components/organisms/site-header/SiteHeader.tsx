import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "../../atoms/button";
import { Input } from "../../atoms/input";
import { Link } from "../../atoms/link";
import { externalLinkAttributes } from "../../atoms/link/types";
import { navigationMenuItemLinkStyle } from "../../atoms/navigation-menu";
import { Sheet, SheetTrigger } from "../../atoms/sheet";
import { NavDropdown } from "../../molecules/nav-dropdown";
import { SearchGuidance } from "../../molecules/search-guidance";
import { Stack } from "../../particles/stack";
import { SiteHeaderBrand } from "./SiteHeaderBrand";
import { CloseIcon, MenuIcon, SearchIcon } from "./SiteHeaderIcons";
import { SiteHeaderMiniCartPanel } from "./SiteHeaderMiniCart";
import { SiteHeaderMobilePanel } from "./SiteHeaderMobilePanel";
import { SiteHeaderUtilityPanel } from "./SiteHeaderUtility";
import {
  type SiteHeaderItem,
  type SiteHeaderProps,
  siteHeaderIconClass,
  siteHeaderMenuSlotClass,
  siteHeaderMobileControlsClass,
  siteHeaderSearchBodyClass,
  siteHeaderSearchCloseClass,
  siteHeaderSearchFormClass,
  siteHeaderSearchInputClass,
  siteHeaderSearchPanelHeaderClass,
  siteHeaderSearchSectionClass,
  siteHeaderSearchSubmitClass,
  siteHeaderSearchTriggerClass,
  siteHeaderToggleIconClass,
  siteHeaderUtilitySearchOpenClass,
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
 * inset floating card. Search opens as a panel in place of the card body: the
 * brand row stays, and the panel adds a labelled search form and the
 * `SearchGuidance` columns below it. Both the strip magnifier and, below `md`,
 * the card magnifier open it; there is no inline search in the bar. The open
 * state lives here, so opening a navigation menu closes the search panel and
 * two panels are never open at once. Opening moves focus into the field;
 * Escape or the visible close control closes the panel and returns focus to
 * the control that opened it, and submitting a non-empty query calls
 * `onSearch` once with the trimmed query while the panel stays open. The close
 * control prints `searchCloseLabel` only; the open-search label stays the
 * trigger's accessible name and is never visible copy. The logo
 * source, the wordmark, each label, the guidance copy, and the search text
 * come from the caller. A dark utility strip hangs above the card: the strip
 * magnifier is the only search control from `md` up and the card keeps its
 * trigger below `md`. The utility strip stays visible in every state: with the
 * search open it keeps its place above the card from `sm` up and moves inside
 * the flush panel below `sm`. The card floats over the page, so a consumer
 * whose layout does not reserve space adds a top offset to the content below
 * it.
 * An open grouped menu panel renders inside the card body below the brand row,
 * in the card's own flow, so the header contains the panel and grows to show
 * it, the same way the search panel does. The slot that holds the panel shows
 * from `md` up, where the navigation row lives. With `miniCart` the strip's
 * cart button opens the right-hand drawer. Below
 * `md` the navigation toggle opens a top panel that is flush with the viewport
 * edges and scrolls on a narrow screen, and returns to the card geometry from
 * `sm` up. The header does not score a page or send a query to a backend.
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
  searchGuidance,
  sticky,
  menuLabel,
  menuTitle,
  utility,
  miniCart,
  className,
}: SiteHeaderProps) {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuSlot, setMenuSlot] = useState<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchOpenerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!searchOpen) {
      return;
    }
    searchInputRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      setSearchOpen(false);
      searchOpenerRef.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  const openSearch = (opener: HTMLElement | null) => {
    searchOpenerRef.current = opener;
    setOpenMenu(null);
    setSearchOpen(true);
  };
  const closeSearch = () => {
    setSearchOpen(false);
    searchOpenerRef.current?.focus();
  };
  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }
    onSearch?.(trimmed);
  };

  return (
    <header
      data-slot="site-header"
      className={siteHeaderVariants({ sticky, searchOpen, className })}
    >
      <Sheet>
        <Link href={skipHref} variant="foreground" className={skipLinkClass}>
          {skipLabel}
        </Link>
        <SiteHeaderUtilityPanel
          utility={{
            ...utility,
            onSearchOpen: (opener) => {
              utility.onSearchOpen?.(opener);
              openSearch(opener ?? null);
            },
          }}
          cartTrigger={Boolean(miniCart)}
          className={searchOpen ? siteHeaderUtilitySearchOpenClass : undefined}
        />
        <SearchPanelBody open={searchOpen}>
          <Stack
            direction="row"
            gap={4}
            className={
              searchOpen
                ? `flex-wrap items-center ${siteHeaderSearchPanelHeaderClass}`
                : "flex-wrap items-center"
            }
          >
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
                    panelContainer={menuSlot}
                    onOpenChange={(next) => {
                      if (next) {
                        setSearchOpen(false);
                      }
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
              <Button
                type="button"
                variant="ghost"
                size="icon"
                data-slot="site-header-search-trigger"
                aria-label={searchTriggerLabel ?? searchLabel}
                aria-expanded={searchOpen}
                onClick={(event) => openSearch(event.currentTarget)}
                className={`${siteHeaderSearchTriggerClass} transition-none hover:rounded-sm!`}
              >
                <SearchIcon className={siteHeaderIconClass} />
              </Button>
              <Sheet
                open={mobilePanelOpen}
                onOpenChange={(next) => {
                  setMobilePanelOpen(next);
                  if (next) {
                    setSearchOpen(false);
                  }
                }}
              >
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
          {searchOpen ? (
            <>
              <section
                data-slot="site-header-search"
                className={siteHeaderSearchSectionClass}
              >
                {/* biome-ignore lint/a11y/useSemanticElements: the labelled form is the search landmark, as in the reference markup */}
                <form
                  role="search"
                  aria-label={searchLabel}
                  onSubmit={handleSearchSubmit}
                  className={siteHeaderSearchFormClass}
                >
                  <Input
                    ref={searchInputRef}
                    data-slot="site-header-search-input"
                    type="text"
                    aria-label={searchLabel}
                    enterKeyHint="search"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    maxLength={512}
                    placeholder={searchPlaceholder}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className={`${siteHeaderSearchInputClass} border-border! bg-background! text-base! focus-visible:border-border!`}
                  />
                  <Button
                    type="submit"
                    variant="ghost"
                    size="icon"
                    data-slot="site-header-search-submit"
                    aria-label={searchSubmitLabel}
                    className={`${siteHeaderSearchSubmitClass} size-12! hover:rounded-md!`}
                  >
                    <SearchIcon className={siteHeaderIconClass} />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    data-slot="site-header-search-close"
                    onClick={closeSearch}
                    className={`${siteHeaderSearchCloseClass} font-normal px-3! hover:rounded-md!`}
                  >
                    {searchCloseLabel}
                  </Button>
                </form>
              </section>
              <SearchGuidance {...searchGuidance} />
            </>
          ) : null}
          <div
            ref={setMenuSlot}
            data-slot="site-header-menu-slot"
            className={openMenu !== null ? siteHeaderMenuSlotClass : undefined}
          />
        </SearchPanelBody>
        {miniCart ? <SiteHeaderMiniCartPanel miniCart={miniCart} /> : null}
      </Sheet>
    </header>
  );
}

/**
 * Body of the header below the utility strip. It is always rendered so the
 * brand row and the search trigger keep their DOM identity across the open
 * transition, which focus restoration depends on; only the open state gives it
 * the panel's vertical scroll and height cap.
 */
function SearchPanelBody({
  open,
  children,
}: {
  open: boolean;
  children: ReactNode;
}) {
  return (
    <div
      data-slot="site-header-search-body"
      className={open ? siteHeaderSearchBodyClass : undefined}
    >
      {children}
    </div>
  );
}

function DesktopEntry({
  item,
  open,
  panelContainer,
  onOpenChange,
}: {
  item: SiteHeaderItem;
  open: boolean;
  panelContainer: HTMLElement | null;
  onOpenChange: (open: boolean) => void;
}) {
  if ("columns" in item) {
    return (
      <NavDropdown
        label={item.label}
        title={item.title}
        columns={item.columns}
        open={open}
        panelContainer={panelContainer}
        onOpenChange={onOpenChange}
      />
    );
  }
  return (
    <Link
      data-slot="site-header-link"
      href={item.href}
      underline={false}
      className={`${navigationMenuItemLinkStyle()} text-inherit!`}
      {...externalLinkAttributes(item.external)}
    >
      {item.label}
    </Link>
  );
}
