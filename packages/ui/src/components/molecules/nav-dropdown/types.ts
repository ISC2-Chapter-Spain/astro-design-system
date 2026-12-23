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

/** One destination in the menu. The label comes from the caller. */
export type NavDropdownItem = {
  label: string;
  href: string;
  /** Opens the destination in a new browsing context. */
  external?: boolean;
};

export type NavDropdownProps = {
  /** Trigger and panel name. The caller supplies the language. */
  label: string;
  /** Disclosure links, one menu item each. */
  items: readonly NavDropdownItem[];
  /** Controlled open state. Omit to let the menu own it. */
  open?: boolean;
  /** Open state used when the menu owns it. */
  defaultOpen?: boolean;
  /** Called with the next open state. */
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

/** Class string for the navigation item. */
export function navDropdownVariants({
  className,
}: Pick<NavDropdownProps, "className"> = {}): string {
  return [...navDropdownClass, className]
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
