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

const tabsContentClass = [
  "mt-2",
  "ring-offset-background",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "focus-visible:ring-offset-2",
] as const;

export type TabsClassProps = {
  className?: string;
};

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the tab list. It fills the parent width. */
export function tabsListVariants({ className }: TabsClassProps = {}): string {
  return join(tabsListClass, className);
}

/**
 * Class string for a tab.
 * The triggers share the list width and a long label wraps.
 * The selected tab uses the background and foreground tokens.
 */
export function tabsTriggerVariants({
  className,
}: TabsClassProps = {}): string {
  return join(tabsTriggerClass, className);
}

/** Class string for a tab panel. The focus ring uses the ring token. */
export function tabsContentVariants({
  className,
}: TabsClassProps = {}): string {
  return join(tabsContentClass, className);
}
