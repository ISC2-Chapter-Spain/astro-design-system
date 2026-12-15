export type TabsVariant = "default" | "bar";

const tabsListClass = [
  "flex",
  "w-full",
  "items-center",
  "justify-center",
  "rounded-lg",
  "bg-muted",
  "p-1",
  "text-muted-foreground",
] as const;

const tabsListBarClass = [
  "flex",
  "w-full",
  "flex-nowrap",
  "items-center",
  "space-x-8",
  "overflow-auto",
  "overscroll-x-auto",
  "border-y",
  "border-border",
  "px-1",
  "py-6",
] as const;

const tabsTriggerClass = [
  "inline-flex",
  "flex-1",
  "min-w-0",
  "items-center",
  "justify-center",
  "wrap-break-word",
  "text-center",
  "rounded-md",
  "px-3",
  "py-1",
  "text-sm",
  "font-medium",
  "ring-offset-background",
  "transition-all",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "focus-visible:ring-offset-2",
  "disabled:pointer-events-none",
  "disabled:opacity-50",
  "data-[state=active]:bg-background",
  "data-[state=active]:text-foreground",
  "data-[state=active]:shadow",
] as const;

const tabsTriggerBarClass = [
  "inline-flex",
  "shrink-0",
  "items-center",
  "justify-center",
  "whitespace-nowrap",
  "rounded-full",
  "border-2",
  "border-transparent",
  "px-3",
  "py-1",
  "text-sm",
  "font-semibold",
  "text-foreground",
  "ring-offset-background",
  "transition-colors",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "focus-visible:ring-offset-2",
  "data-[state=active]:border-primary",
] as const;

const tabsContentClass = [
  "mt-2",
  "ring-offset-background",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "focus-visible:ring-offset-2",
] as const;

const tabsContentBarClass = [
  "ring-offset-background",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "focus-visible:ring-offset-2",
] as const;

export type TabsClassProps = {
  className?: string;
  variant?: TabsVariant;
};

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

function pick(
  variant: TabsVariant,
  fallback: readonly string[],
  bar: readonly string[],
): readonly string[] {
  return variant === "bar" ? bar : fallback;
}

/** Class string for the tab list. It fills the parent width by default. */
export function tabsListVariants({
  className,
  variant = "default",
}: TabsClassProps = {}): string {
  return join(pick(variant, tabsListClass, tabsListBarClass), className);
}

/**
 * Class string for a tab.
 * The triggers share the list width and a long label wraps by default.
 * The bar variant keeps every trigger on one row with a selected border in the primary token.
 */
export function tabsTriggerVariants({
  className,
  variant = "default",
}: TabsClassProps = {}): string {
  return join(pick(variant, tabsTriggerClass, tabsTriggerBarClass), className);
}

/** Class string for a tab panel. The default variant adds top spacing. */
export function tabsContentVariants({
  className,
  variant = "default",
}: TabsClassProps = {}): string {
  return join(pick(variant, tabsContentClass, tabsContentBarClass), className);
}
