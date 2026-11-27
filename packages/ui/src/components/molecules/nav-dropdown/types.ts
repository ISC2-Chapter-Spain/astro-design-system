const navDropdownClass = [
  "w-fit",
  "[&_[data-slot=navigation-menu-viewport]]:hidden",
] as const;

/** One destination in the menu. The label comes from the caller. */
export type NavDropdownItem = {
  label: string;
  href: string;
};

export type NavDropdownProps = {
  /** Trigger and navigation name. The caller supplies the language. */
  label: string;
  items: readonly NavDropdownItem[];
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
