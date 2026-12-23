import type { RefObject } from "react";
import type { SearchGuidanceProps } from "../../molecules/search-guidance/types";

/** Ref to the element that opens the search panel and receives focus on close. */
export type SiteSearchTriggerRef = RefObject<HTMLElement | null>;

export type SiteSearchProps = {
  /** Controlled open state. Omit it to let the panel keep its own state. */
  open?: boolean;
  /** Called with the next open state whenever the panel closes itself. */
  onOpenChange?: (open: boolean) => void;
  /** Route identity; any change of this value closes the open panel. */
  routeKey?: string;
  /** Element that opened the panel; focus returns to it when the panel closes. */
  triggerRef?: SiteSearchTriggerRef;
  /** Input placeholder and accessible name, forwarded to SiteSearchForm. */
  placeholder?: string;
  /** Initial query for the uncontrolled search form. */
  initialQuery?: string;
  /** Accessible name of the submit button, forwarded to SiteSearchForm. */
  submitLabel?: string;
  /** Accessible name of the clear button, forwarded to SiteSearchForm. */
  clearLabel?: string;
  /** Native form action, forwarded to SiteSearchForm. */
  action?: string;
  /** Called with the current query when the form submits. */
  onSubmit?: (query: string) => void;
  /** Guidance groups rendered by the always-visible SearchGuidance columns. */
  guidanceItems: SearchGuidanceProps;
  className?: string;
};

const siteSearchPanelClasses = [
  "absolute",
  "inset-x-0",
  "top-full",
  "z-40",
  "w-full",
  "bg-background",
  "shadow-md",
] as const;

const siteSearchFormRowClasses = [
  "px-5",
  "pt-8",
  "pb-8",
  "md:px-[7.5rem]",
  "xl:px-[9rem]",
] as const;

/** Class string for the panel at rest: full width, anchored below the header. */
export const siteSearchPanelClass: string = siteSearchPanelClasses.join(" ");

/** Class string for the padded row that holds the search form. */
export const siteSearchFormRowClass: string =
  siteSearchFormRowClasses.join(" ");

/**
 * Class string for the panel. Closed, it adds `hidden` so the panel is
 * `display: none` and takes no space in the header box.
 */
export function siteSearchVariants({
  open = false,
  className,
}: {
  open?: boolean;
  className?: string;
} = {}): string {
  return [...siteSearchPanelClasses, open ? undefined : "hidden", className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
