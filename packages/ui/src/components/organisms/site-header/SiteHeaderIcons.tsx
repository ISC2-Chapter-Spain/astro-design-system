import {
  siteHeaderIconClass,
  siteHeaderMiniCartChevronClass,
  siteHeaderUtilityIconClass,
} from "./types";

/**
 * Inline glyphs of the header. Each one is decorative: the control that wraps
 * it carries the accessible name. The marks stay inline so the organism takes
 * no icon package.
 */
export function SearchIcon({
  slot = "site-header-search-icon",
  className = siteHeaderIconClass,
}: {
  slot?: string;
  className?: string;
}) {
  return (
    <svg
      data-slot={slot}
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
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

export function MenuIcon({
  className = siteHeaderIconClass,
}: {
  className?: string;
} = {}) {
  return (
    <svg
      data-slot="site-header-menu-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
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

/** Close mark of an open panel, the same cross the sheet atom draws. */
export function CloseIcon({
  className = siteHeaderIconClass,
}: {
  className?: string;
} = {}) {
  return (
    <svg
      data-slot="site-header-close-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function AccountIcon() {
  return (
    <svg
      data-slot="site-header-account-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={siteHeaderUtilityIconClass}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
    </svg>
  );
}

export function CartIcon() {
  return (
    <svg
      data-slot="site-header-cart-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={siteHeaderUtilityIconClass}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  );
}

/** Chevron affordance of the mini cart's suggested links. */
export function ChevronIcon({
  className = siteHeaderMiniCartChevronClass,
}: {
  className?: string;
}) {
  return (
    <svg
      data-slot="site-header-chevron-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
