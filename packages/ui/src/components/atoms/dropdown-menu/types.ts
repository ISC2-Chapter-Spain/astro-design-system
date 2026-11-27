const dropdownMenuTriggerClass = [
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
] as const;

const dropdownMenuContentClass = [
  "z-50",
  "max-h-[var(--radix-dropdown-menu-content-available-height)]",
  "min-w-32",
  "overflow-y-auto",
  "overflow-x-hidden",
  "rounded-md",
  "border",
  "border-border",
  "bg-popover",
  "p-1",
  "text-popover-foreground",
  "shadow-md",
  "origin-[var(--radix-dropdown-menu-content-transform-origin)]",
] as const;

const dropdownMenuSubContentClass = [
  "z-50",
  "min-w-32",
  "overflow-hidden",
  "rounded-md",
  "border",
  "border-border",
  "bg-popover",
  "p-1",
  "text-popover-foreground",
  "shadow-lg",
  "origin-[var(--radix-dropdown-menu-content-transform-origin)]",
] as const;

const dropdownMenuItemClass = [
  "relative",
  "flex",
  "cursor-default",
  "select-none",
  "items-center",
  "gap-2",
  "rounded-sm",
  "px-2",
  "py-1.5",
  "text-sm",
  "outline-none",
  "transition-colors",
  "focus:bg-accent",
  "focus:text-accent-foreground",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "data-[disabled]:pointer-events-none",
  "data-[disabled]:opacity-50",
  "[&>svg]:size-4",
  "[&>svg]:shrink-0",
] as const;

const dropdownMenuCheckedItemClass = [
  "relative",
  "flex",
  "cursor-default",
  "select-none",
  "items-center",
  "rounded-sm",
  "py-1.5",
  "pr-2",
  "pl-8",
  "text-sm",
  "outline-none",
  "transition-colors",
  "focus:bg-accent",
  "focus:text-accent-foreground",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "data-[disabled]:pointer-events-none",
  "data-[disabled]:opacity-50",
] as const;

const dropdownMenuSubTriggerClass = [
  "flex",
  "cursor-default",
  "select-none",
  "items-center",
  "gap-2",
  "rounded-sm",
  "px-2",
  "py-1.5",
  "text-sm",
  "outline-none",
  "focus:bg-accent",
  "focus:text-accent-foreground",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "data-[state=open]:bg-accent",
  "[&_svg]:pointer-events-none",
  "[&_svg]:size-4",
  "[&_svg]:shrink-0",
] as const;

const dropdownMenuLabelClass = [
  "px-2",
  "py-1.5",
  "text-sm",
  "font-semibold",
] as const;

const dropdownMenuSeparatorClass = [
  "-mx-1",
  "my-1",
  "h-px",
  "bg-muted",
] as const;

const dropdownMenuShortcutClass = [
  "ml-auto",
  "text-xs",
  "tracking-widest",
  "opacity-60",
] as const;

export type DropdownMenuClassProps = {
  className?: string;
  /** Indents the row so it lines up under a checkbox or radio item. */
  inset?: boolean;
};

function join(
  base: readonly string[],
  className: string | undefined,
  inset = false,
): string {
  return [...base, inset ? "pl-8" : undefined, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for a bare trigger. The focus ring uses the ring token. */
export function dropdownMenuTriggerVariants({
  className,
}: Pick<DropdownMenuClassProps, "className"> = {}): string {
  return join(dropdownMenuTriggerClass, className);
}

/** Class string for the menu panel. The fill is the popover token. */
export function dropdownMenuContentVariants({
  className,
}: Pick<DropdownMenuClassProps, "className"> = {}): string {
  return join(dropdownMenuContentClass, className);
}

/** Class string for a nested menu panel. */
export function dropdownMenuSubContentVariants({
  className,
}: Pick<DropdownMenuClassProps, "className"> = {}): string {
  return join(dropdownMenuSubContentClass, className);
}

/** Class string for a menu item. `inset` adds the checkbox indent. */
export function dropdownMenuItemVariants({
  className,
  inset = false,
}: DropdownMenuClassProps = {}): string {
  return join(dropdownMenuItemClass, className, inset);
}

/** Class string for a checkbox or radio item. */
export function dropdownMenuCheckedItemVariants({
  className,
}: Pick<DropdownMenuClassProps, "className"> = {}): string {
  return join(dropdownMenuCheckedItemClass, className);
}

/** Class string for a submenu trigger. */
export function dropdownMenuSubTriggerVariants({
  className,
  inset = false,
}: DropdownMenuClassProps = {}): string {
  return join(dropdownMenuSubTriggerClass, className, inset);
}

/** Class string for a menu label. */
export function dropdownMenuLabelVariants({
  className,
  inset = false,
}: DropdownMenuClassProps = {}): string {
  return join(dropdownMenuLabelClass, className, inset);
}

/** Class string for a menu rule. The fill is the muted token. */
export function dropdownMenuSeparatorVariants({
  className,
}: Pick<DropdownMenuClassProps, "className"> = {}): string {
  return join(dropdownMenuSeparatorClass, className);
}

/** Class string for a shortcut hint. */
export function dropdownMenuShortcutVariants({
  className,
}: Pick<DropdownMenuClassProps, "className"> = {}): string {
  return join(dropdownMenuShortcutClass, className);
}
