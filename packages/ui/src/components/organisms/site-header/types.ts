const siteHeaderCardClass = [
  "z-30",
  "rounded-lg",
  "shadow-md",
  "bg-background/90",
  "backdrop-blur-md",
  "px-4",
  "py-5",
  "sm:bg-background",
  "lg:p-8",
] as const;

const siteHeaderStaticClass = [
  "absolute",
  "top-6",
  "left-4",
  "right-4",
  "sm:left-8",
  "sm:right-8",
] as const;

const siteHeaderStickyClass = [
  "sticky",
  "top-[calc(env(safe-area-inset-top)+1.5rem)]",
  "mx-4",
  "my-6",
  "sm:mx-8",
] as const;

/** One destination. The label comes from the caller. */
export type SiteHeaderLink = {
  label: string;
  href: string;
  /** Opens the destination in a new browsing context. */
  external?: boolean;
};

/** One link column of a grouped navigation panel. */
export type SiteHeaderMenuItemColumn = {
  /** Group heading. The caller supplies the language. */
  heading?: string;
  items: readonly SiteHeaderLink[];
};

/**
 * A navigation item that opens a menu of destinations: a flat list (`items`),
 * or the grouped mega panel with a title and link columns (`title` and
 * `columns`).
 */
export type SiteHeaderMenuItem =
  | { label: string; items: readonly SiteHeaderLink[] }
  | {
      label: string;
      title: string;
      columns: readonly SiteHeaderMenuItemColumn[];
    };

/** @deprecated Renamed to `SiteHeaderMenuItem`; the `SiteHeaderMenu` name is the panel component. */
export type SiteHeaderMenu = SiteHeaderMenuItem;

export type SiteHeaderItem = SiteHeaderLink | SiteHeaderMenuItem;

/** The right-hand mini cart drawer opened from the strip's cart button. */
export type SiteHeaderMiniCart = {
  /**
   * Heading of the panel and its accessible name. The caller supplies the
   * language.
   */
  title: string;
  /** Accessible name of the panel's close control. The caller supplies the language. */
  closeLabel: string;
  /** First empty-state line, at body size. The caller supplies the language. */
  emptyLine: string;
  /**
   * Second empty-state line, at headline size on half the panel width. The
   * caller supplies the language.
   */
  emptyHeadline: string;
  /** Label of the suggested links group. The caller supplies the language. */
  suggestedLabel: string;
  /**
   * Suggested links, clamped to two lines each. Omit the list, or pass an
   * empty one, and the group is not rendered at all.
   */
  suggestedLinks?: readonly SiteHeaderLink[];
};

/** One currency the strip lists. The label is the visible option text. */
export type SiteHeaderCurrencyOption = {
  value: string;
  label: string;
};

/**
 * The dark utility strip above the card. Every label comes from the caller, so
 * the organism carries no product copy of its own.
 */
export type SiteHeaderUtility = {
  /** Register destination, the first control of the strip. */
  registerLink: SiteHeaderLink;
  /**
   * Accessible name of the strip magnifier. From `md` up the strip magnifier is
   * the only search control of the header; below `md` the card keeps the
   * trigger that opens the search panel.
   */
  searchLabel: string;
  /** Called when the strip magnifier is pressed. */
  onSearchOpen?: () => void;
  /** Sign-in destination. Its label names the icon link. */
  signInLink: SiteHeaderLink;
  /** Accessible name of the currency combobox. */
  currencyLabel: string;
  /** Value of the selected currency option. */
  currency: string;
  currencyOptions: readonly SiteHeaderCurrencyOption[];
  /** Called with the value of the option the visitor picks. */
  onCurrencyChange?: (value: string) => void;
  /** Accessible name of the cart button. */
  cartLabel: string;
  /** Disables the cart button, for a cart that is still resolving. */
  cartDisabled?: boolean;
  /** Called when the cart button is pressed. */
  onCartOpen?: () => void;
};

export type SiteHeaderProps = {
  /** Home destination for the brand lockup. */
  homeHref: string;
  /**
   * Chapter name shown as the wordmark when no logo source is set. It also
   * names the home link of a logo that carries no alt text.
   */
  wordmark?: string;
  /** Image source of the chapter logo, supplied by the caller. */
  logoSrc?: string;
  /**
   * Alt text of the logo. Omit it for a decorative logo; the home link then
   * takes the wordmark as its name.
   */
  logoAlt?: string;
  /** Skip link text. The caller supplies the language. */
  skipLabel: string;
  /** Target of the skip link, including the hash. */
  skipHref: string;
  /** Accessible name of the navigation. The caller supplies the language. */
  navLabel: string;
  items: readonly SiteHeaderItem[];
  /** Accessible name of the search field. The caller supplies the language. */
  searchLabel: string;
  /** Search submit text. The caller supplies the language. */
  searchSubmitLabel: string;
  searchPlaceholder?: string;
  /** Called with the current query when search is submitted. */
  onSearch?: (query: string) => void;
  /** Text of the control that closes the search panel. Falls back to the trigger label. */
  searchCloseLabel?: string;
  /**
   * Accessible name of the search icon that opens the search panel on narrow
   * viewports. Falls back to the search label.
   */
  searchTriggerLabel?: string;
  /**
   * Keeps the card stuck to the top of the viewport while the page scrolls.
   * Off by default, which matches the reference bar that scrolls away. The
   * sticky card stays in flow, so it needs no top offset from the consumer.
   */
  sticky?: boolean;
  /** Accessible name of the navigation toggle. The caller supplies the language. */
  menuLabel: string;
  /** Title of the mobile menu panel. The caller supplies the language. */
  menuTitle: string;
  /**
   * Dark utility strip above the card. Omit it and the header renders the card
   * alone, exactly as it did before the strip existed.
   */
  utility?: SiteHeaderUtility;
  /**
   * Mini cart drawer opened from the strip's cart button. It needs the strip:
   * without `utility` there is no control that could open the panel.
   */
  miniCart?: SiteHeaderMiniCart;
  className?: string;
};

/** Class string for the chapter header card. */
export function siteHeaderVariants({
  sticky = false,
  className,
}: Pick<SiteHeaderProps, "sticky" | "className"> = {}): string {
  return [
    ...(sticky ? siteHeaderStickyClass : siteHeaderStaticClass),
    ...siteHeaderCardClass,
    className,
  ]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

const brandLinkClass = [
  "inline-flex",
  "shrink-0",
  "items-center",
  "rounded-sm",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
] as const;

const logoClass = ["h-7", "w-auto"] as const;

const iconClass = ["size-5"] as const;

const mobileControlsClass = [
  "ml-auto",
  "flex",
  "items-center",
  "gap-6",
] as const;

/** Class string for the home link around the logo. */
export function siteHeaderBrandVariants({
  className,
}: {
  className?: string;
} = {}): string {
  return [...brandLinkClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the logo image. */
export const siteHeaderLogoClass: string = logoClass.join(" ");

/** Class string for the mobile icon glyphs. */
export const siteHeaderIconClass: string = iconClass.join(" ");

/** Class string for the row of mobile icon controls. */
export const siteHeaderMobileControlsClass: string =
  mobileControlsClass.join(" ");

/*
 * Mobile navigation panel. Below `sm` the panel is flush with the viewport
 * edges, square-cornered, one dynamic viewport tall, and scrolls its own
 * content. From `sm` up it returns to the card geometry: inset by the card's
 * offsets, rounded, auto height, capped so a full list never passes the
 * viewport. The border of the top edge is drawn transparent instead of
 * removed, because a later utility cannot switch off the side's hairline.
 */
const mobilePanelClass = [
  "flex",
  "flex-col",
  "h-dvh",
  "overflow-y-auto",
  "rounded-none",
  "border-transparent",
  "shadow-none",
  "pb-8",
  "sm:top-6",
  "sm:right-8",
  "sm:left-8",
  "sm:h-auto",
  "sm:max-h-[calc(100vh-3rem)]",
  "sm:rounded-lg",
  "sm:pb-0",
  "sm:shadow-md",
] as const;

const mobilePanelHeaderClass = [
  "flex",
  "items-center",
  "justify-between",
  "px-4",
  "py-5",
  "lg:p-8",
  "max-sm:px-8",
  "max-sm:pt-16",
] as const;

const mobilePanelListClass = ["flex", "flex-col", "px-8", "sm:px-6"] as const;

const mobilePanelRowClass = [
  "flex",
  "w-full",
  "items-center",
  "justify-between",
  "border-b",
  "border-border",
  "sm:border-none",
] as const;

const mobilePanelItemClass = [
  "flex",
  "w-full",
  "items-center",
  "justify-between",
  "gap-2",
  "text-left",
] as const;

const mobilePanelChildrenClass = [
  "flex",
  "flex-col",
  "gap-1",
  "pb-2",
  "pl-4",
] as const;

const toggleIconClass = ["size-6"] as const;

/** Class string for the mobile navigation panel. */
export const siteHeaderMobilePanelClass: string = mobilePanelClass.join(" ");

/** Class string for the panel's brand row. */
export const siteHeaderMobilePanelHeaderClass: string =
  mobilePanelHeaderClass.join(" ");

/** Class string for the wrapper around the panel's item rows. */
export const siteHeaderMobilePanelListClass: string =
  mobilePanelListClass.join(" ");

/** Class string for one item row of the panel. */
export const siteHeaderMobilePanelRowClass: string =
  mobilePanelRowClass.join(" ");

/** Class string that adds the row layout to an item's trigger style. */
export const siteHeaderMobilePanelItemClass: string =
  mobilePanelItemClass.join(" ");

/** Class string for the links a trigger reveals inside the panel. */
export const siteHeaderMobilePanelChildrenClass: string =
  mobilePanelChildrenClass.join(" ");

/** Class string for the toggle's glyph, the hamburger or the close mark. */
export const siteHeaderToggleIconClass: string = toggleIconClass.join(" ");

/** Class string for a panel trigger's chevron, pointing down until opened. */
export function siteHeaderMobilePanelChevronClass(open: boolean): string {
  return [
    "size-4",
    "shrink-0",
    "transition-transform",
    open ? "rotate-270" : "rotate-90",
  ].join(" ");
}

/*
 * Utility strip. The header element is the card, so the strip hangs above the
 * card's top edge: it starts one card offset up (`-top-6`, the same 1.5rem the
 * card and its sticky margin use) and is one `h-6` band tall, which keeps it on
 * screen and reproduces the visible band of the reference strip without the
 * card covering any of it. Width follows the reference: the full inset row
 * below `sm`, then right-aligned. The reference offsets `sm:right-12` and
 * `md:right-16` are measured from a full-width header; our card is inset by
 * `sm:left-8 sm:right-8`, so the same visual positions are `sm:right-4` and
 * `md:right-8` here.
 */
const utilityStripClass = [
  "-top-6",
  "-left-4",
  "-right-4",
  "absolute",
  "z-10",
  "flex",
  "h-6",
  "sm:left-auto",
  "sm:right-4",
  "md:right-8",
] as const;

const utilityBarClass = [
  "relative",
  "h-full",
  "w-full",
  "rounded-b-lg",
  "bg-foreground",
  "text-background",
  "sm:w-auto",
] as const;

const utilityControlsClass = [
  "flex",
  "h-full",
  "items-center",
  "justify-around",
  "max-sm:mx-auto",
  "max-sm:max-w-[25rem]",
  "sm:justify-normal",
] as const;

const utilityItemFocusClass = [
  "rounded-sm",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-background",
] as const;

const utilityLinkClass = [
  ...utilityItemFocusClass,
  "inline-flex",
  "h-full",
  "items-center",
  "px-2",
  "text-xs",
] as const;

const utilityIconButtonClass = [
  ...utilityItemFocusClass,
  "inline-flex",
  "h-full",
  "items-center",
  "justify-center",
  "px-2",
] as const;

const utilitySearchButtonClass = [
  ...utilityItemFocusClass,
  "h-full",
  "items-center",
  "justify-center",
  "px-2",
  "hidden",
  "md:inline-flex",
] as const;

const utilityCartButtonClass = [
  "disabled:cursor-progress",
  "disabled:opacity-35",
] as const;

/*
 * The currency control reuses the select atom, whose trigger is styled for a
 * light surface and carries its own border, padding, text color and glyph
 * color. This repository has no class-merge helper, and the atom's own color
 * utilities would win a plain className tie, so the dark overrides are
 * descendant selectors: they are more specific than the atom's utilities and
 * leave the atom itself untouched.
 */
const utilityCurrencyClass = [
  "h-full",
  "[&>[data-slot=select-trigger]]:h-6",
  "[&>[data-slot=select-trigger]]:border-transparent",
  "[&>[data-slot=select-trigger]]:px-2",
  "[&>[data-slot=select-trigger]]:py-0",
  "[&>[data-slot=select-trigger]]:text-xs",
  "[&>[data-slot=select-trigger]]:text-background",
  "[&>[data-slot=select-trigger]]:focus-visible:border-transparent",
  "[&>[data-slot=select-trigger]]:focus-visible:ring-background",
  "[&>[data-slot=select-trigger]_svg]:text-background",
] as const;

/** Class string for the strip wrapper that hangs above the card. */
export const siteHeaderUtilityClass: string = utilityStripClass.join(" ");

/** Class string for the dark bar of the strip. */
export const siteHeaderUtilityBarClass: string = utilityBarClass.join(" ");

/** Class string for the row of strip controls. */
export const siteHeaderUtilityControlsClass: string =
  utilityControlsClass.join(" ");

/** Class string for the register link of the strip. */
export const siteHeaderUtilityLinkClass: string = utilityLinkClass.join(" ");

/**
 * Class string for the strip magnifier. It carries no base display utility:
 * `hidden` is the only display below `md`, so the button is out of the reachable
 * order there and the card trigger is the single search affordance.
 */
export const siteHeaderUtilitySearchButtonClass: string =
  utilitySearchButtonClass.join(" ");

/** Class string for a strip icon button. */
export const siteHeaderUtilityIconButtonClass: string =
  utilityIconButtonClass.join(" ");

/** Class string for the cart button, including its disabled look. */
export const siteHeaderUtilityCartButtonClass: string =
  utilityCartButtonClass.join(" ");

/** Class string for the wrapper that dark-styles the currency trigger. */
export const siteHeaderUtilityCurrencyClass: string =
  utilityCurrencyClass.join(" ");

/** Class string for the glyphs of the utility strip. */
export const siteHeaderUtilityIconClass: string = "size-4";

/*
 * Mini cart drawer. The panel is the wide right-hand sheet: the atom supplies
 * the width (`w-[calc(100dvw-2.5rem)]` below `sm`, `sm:max-w-[34rem]` from `sm` up,
 * the nearest house token to the reference 547-pixel panel), the full viewport
 * height and
 * the close control. The column below keeps the header row and the empty state
 * still and lets the suggested links scroll in what is left. Its width is half
 * the panel from `sm` up and the full width below, which avoids a plain tie
 * between a width and its `max-sm:` counterpart.
 */
const miniCartColumnClass = ["flex", "h-full", "flex-col", "gap-4"] as const;

const miniCartHeaderClass = ["flex", "items-center", "pr-10"] as const;

const miniCartEmptyClass = ["flex", "flex-col", "gap-2"] as const;

const miniCartEmptyLineClass = ["text-base"] as const;

const miniCartEmptyHeadlineClass = [
  "w-full",
  "text-lg",
  "font-semibold",
  "sm:w-1/2",
] as const;

const miniCartLinksClass = [
  "flex",
  "min-h-0",
  "flex-1",
  "flex-col",
  "gap-3",
  "overflow-y-auto",
] as const;

const miniCartLinksLabelClass = [
  "border-b",
  "border-border",
  "pb-2",
  "text-xs",
  "uppercase",
  "tracking-wide",
  "text-muted-foreground",
] as const;

const miniCartListClass = ["flex", "flex-col", "gap-3"] as const;

const miniCartLinkClass = ["flex", "items-center", "gap-2", "text-sm"] as const;

const miniCartLinkLabelClass = ["line-clamp-2"] as const;

/** Class string for the mini cart column that holds the panel together. */
export const siteHeaderMiniCartColumnClass: string =
  miniCartColumnClass.join(" ");

/** Class string for the mini cart header row. It reserves room for the close control. */
export const siteHeaderMiniCartHeaderClass: string =
  miniCartHeaderClass.join(" ");

/** Class string for the empty-state block. */
export const siteHeaderMiniCartEmptyClass: string =
  miniCartEmptyClass.join(" ");

/** Class string for the first empty-state line. */
export const siteHeaderMiniCartEmptyLineClass: string =
  miniCartEmptyLineClass.join(" ");

/** Class string for the second empty-state line. */
export const siteHeaderMiniCartEmptyHeadlineClass: string =
  miniCartEmptyHeadlineClass.join(" ");

/** Class string for the scrolling suggested links region. */
export const siteHeaderMiniCartLinksClass: string =
  miniCartLinksClass.join(" ");

/** Class string for the suggested links label. */
export const siteHeaderMiniCartLinksLabelClass: string =
  miniCartLinksLabelClass.join(" ");

/** Class string for the suggested links list. */
export const siteHeaderMiniCartListClass: string = miniCartListClass.join(" ");

/** Class string for one suggested link. */
export const siteHeaderMiniCartLinkClass: string = miniCartLinkClass.join(" ");

/** Class string for the clamped text of a suggested link. */
export const siteHeaderMiniCartLinkLabelClass: string =
  miniCartLinkLabelClass.join(" ");

/** Class string for the chevron of a suggested link. */
export const siteHeaderMiniCartChevronClass: string = "size-4 shrink-0";
