const navDropdownClass = ["relative", "w-fit"] as const;

const navDropdownTriggerClass = [
  "group",
  "flex",
  "w-full",
  "cursor-pointer",
  "items-center",
  "justify-between",
  "gap-2",
  "rounded-sm",
  "px-4",
  "py-2",
  "text-left",
  "text-sm",
  "font-medium",
  "text-foreground",
  "transition-colors",
  "hover:bg-accent",
  "hover:text-accent-foreground",
  "active:bg-accent",
  "focus:outline-none",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "md:px-3",
  "md:py-1",
] as const;

const navDropdownPanelClass = [
  "absolute",
  "left-0",
  "top-full",
  "z-50",
  "mt-1",
  "min-w-40",
  "rounded-md",
  "border",
  "border-border",
  "bg-popover",
  "p-1",
  "text-popover-foreground",
  "shadow-md",
] as const;

const navDropdownMegaPanelAnchoredClass = [
  "absolute",
  "left-4",
  "right-4",
  "top-full",
  "z-50",
  "mt-1",
] as const;

const navDropdownMegaPanelBaseClass = [
  "rounded-md",
  "border",
  "border-border",
  "bg-popover",
  "text-popover-foreground",
  "shadow-md",
] as const;

/** One destination in the menu. The label comes from the caller. */
export type NavDropdownItem = {
  label: string;
  href: string;
  /** Opens the destination in a new browsing context. */
  external?: boolean;
};

/** One link column of the grouped panel. Omit the heading and the column has none. */
export type NavDropdownColumn = {
  heading?: string;
  items: readonly NavDropdownItem[];
};

type NavDropdownBaseProps = {
  /** Trigger and panel name. The caller supplies the language. */
  label: string;
  /** Controlled open state. Omit to let the menu own it. */
  open?: boolean;
  /** Open state used when the menu owns it. */
  defaultOpen?: boolean;
  /** Called with the next open state. */
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

/**
 * A flat disclosure of links (`items`), or the grouped mega panel with a title
 * and link columns (`title` and `columns`).
 */
export type NavDropdownProps = NavDropdownBaseProps &
  (
    | {
        items: readonly NavDropdownItem[];
        title?: undefined;
        columns?: undefined;
      }
    | {
        title: string;
        columns: readonly NavDropdownColumn[];
        items?: undefined;
        /**
         * Element outside this component that receives the open grouped
         * panel, for example a slot inside a header card. The container owns
         * the placement, so the panel drops its own offsets and fills it, in
         * the container's own flow. Omit it to keep the panel below the
         * trigger.
         */
        panelContainer?: HTMLElement | null;
      }
  );

/**
 * Class string for the navigation item. The grouped form is not positioned, so
 * an anchored mega panel takes the nearest positioned ancestor as its
 * containing block.
 */
export function navDropdownVariants({
  className,
  grouped = false,
}: Pick<NavDropdownProps, "className"> & { grouped?: boolean } = {}): string {
  return [...navDropdownClass, grouped ? "static" : "relative", className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the disclosure trigger. */
export function navDropdownTriggerVariants(): string {
  return navDropdownTriggerClass.join(" ");
}

/** Class string for the open panel below the trigger. */
export function navDropdownPanelVariants(): string {
  return navDropdownPanelClass.join(" ");
}

/**
 * Class string for the open mega panel, wide enough for its columns. With
 * `anchored` it sits below the trigger; without it the panel fills the
 * container that received it.
 */
export function navDropdownMegaPanelVariants({
  anchored = true,
}: {
  anchored?: boolean;
} = {}): string {
  return [
    ...(anchored ? navDropdownMegaPanelAnchoredClass : []),
    ...navDropdownMegaPanelBaseClass,
  ].join(" ");
}
