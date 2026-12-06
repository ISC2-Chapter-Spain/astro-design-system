const navigationMenuClass = [
  "relative",
  "z-10",
  "flex",
  "max-w-max",
  "flex-1",
  "items-center",
  "justify-center",
] as const;

const navigationMenuListClass = [
  "group",
  "flex",
  "flex-1",
  "list-none",
  "items-center",
  "justify-center",
  "space-x-1",
] as const;

const navigationMenuTriggerClass = [
  "group",
  "inline-flex",
  "h-9",
  "w-max",
  "items-center",
  "justify-center",
  "rounded-md",
  "bg-background",
  "px-4",
  "py-2",
  "text-sm",
  "font-medium",
  "transition-colors",
  "hover:bg-accent",
  "hover:text-accent-foreground",
  "focus:bg-accent",
  "focus:text-accent-foreground",
  "focus:outline-none",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:pointer-events-none",
  "disabled:opacity-50",
  "data-[state=open]:bg-accent/50",
  "data-[state=open]:text-accent-foreground",
  "data-[state=open]:hover:bg-accent",
  "data-[state=open]:focus:bg-accent",
] as const;

const navigationMenuContentClass = [
  "left-0",
  "top-0",
  "flex",
  "w-full",
  "flex-col",
  "gap-1",
  "p-2",
  "md:absolute",
  "md:w-auto",
  "md:min-w-40",
] as const;

const navigationMenuItemLinkClass = [
  "rounded-sm",
  "px-3",
  "py-2",
  "text-sm",
  "font-medium",
  "transition-colors",
  "hover:bg-accent",
  "hover:text-accent-foreground",
  "focus:bg-accent",
  "focus:text-accent-foreground",
  "focus:outline-none",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
] as const;

const navigationMenuViewportClass = [
  "origin-top",
  "relative",
  "mt-1.5",
  "h-[var(--radix-navigation-menu-viewport-height)]",
  "w-full",
  "overflow-hidden",
  "rounded-md",
  "border",
  "border-border",
  "bg-popover",
  "text-popover-foreground",
  "shadow",
  "md:w-[var(--radix-navigation-menu-viewport-width)]",
] as const;

const navigationMenuIndicatorClass = [
  "top-full",
  "z-[1]",
  "flex",
  "h-1.5",
  "items-end",
  "justify-center",
  "overflow-hidden",
] as const;

export type NavigationMenuClassProps = {
  className?: string;
};

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the navigation root. */
export function navigationMenuVariants({
  className,
}: NavigationMenuClassProps = {}): string {
  return join(navigationMenuClass, className);
}

/** Class string for the list of navigation items. */
export function navigationMenuListVariants({
  className,
}: NavigationMenuClassProps = {}): string {
  return join(navigationMenuListClass, className);
}

/**
 * Class string for a trigger or a link that should look like one.
 * The resting fill is the background token. Hover and focus use the accent token.
 */
export function navigationMenuTriggerStyle(className?: string): string {
  return join(navigationMenuTriggerClass, className);
}

/**
 * Class string for a link inside an open panel.
 * The display utility stays out: the panel stacks the link as a flex item, and a
 * row link composes this with the trigger style without two display utilities.
 */
export function navigationMenuItemLinkStyle(className?: string): string {
  return join(navigationMenuItemLinkClass, className);
}

/** Class string for the panel that opens under a trigger. */
export function navigationMenuContentVariants({
  className,
}: NavigationMenuClassProps = {}): string {
  return join(navigationMenuContentClass, className);
}

/** Class string for the shared panel. The fill is the popover token. */
export function navigationMenuViewportVariants({
  className,
}: NavigationMenuClassProps = {}): string {
  return join(navigationMenuViewportClass, className);
}

/** Class string for the active-item marker. */
export function navigationMenuIndicatorVariants({
  className,
}: NavigationMenuClassProps = {}): string {
  return join(navigationMenuIndicatorClass, className);
}
