import type { ReactNode } from "react";

/** Maximum number of menu columns the organism accepts. */
export const siteHeaderMenuMaxColumns = 6;

export type SiteHeaderMenuProps = {
  /** Menu blocks passed as slots: info, text submenu, icon submenu, image CTA. */
  children?: ReactNode;
  /** Grid column count; defaults to the child count and is capped at six. */
  columns?: number;
  /** Controlled open state. Omit it to let the menu keep its own state. */
  open?: boolean;
  /** Called with the next open state whenever the menu closes itself. */
  onOpenChange?: (open: boolean) => void;
  /** Route identity; any change of this value closes the open menu. */
  routeKey?: string;
  /** Accessible name of the menu panel. */
  label: string;
  className?: string;
};

const siteHeaderMenuPanelClasses = [
  "absolute",
  "inset-x-0",
  "top-full",
  "z-40",
  "w-full",
  "bg-background",
  "shadow-md",
] as const;

const siteHeaderMenuGridClasses = ["gap-5", "p-8", "pt-0"] as const;

/** Class string for the open panel: an overlay grid below the header. */
export const siteHeaderMenuClass: string = [
  ...siteHeaderMenuPanelClasses,
  "grid",
  ...siteHeaderMenuGridClasses,
].join(" ");

/** Class string for the wrapper that aligns the optional image CTA to the end. */
export const siteHeaderMenuCtaClass = "flex justify-end";

/**
 * Class string for the menu panel. Closed, it swaps the grid for `hidden` so
 * the panel is `display: none` and takes no space in the header box.
 */
export function siteHeaderMenuVariants({
  open = false,
  className,
}: {
  open?: boolean;
  className?: string;
} = {}): string {
  const base = open
    ? siteHeaderMenuClass
    : [...siteHeaderMenuPanelClasses, "hidden"].join(" ");
  return [base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
