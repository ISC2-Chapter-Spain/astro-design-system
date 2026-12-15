import type { EventCardProps } from "../../molecules/event-card";

export type EventsSectionCategory = {
  /** Stable category id used to wire the tab trigger and its panel. */
  id: string;
  /** Visible tab label. The caller supplies the language. */
  label: string;
  /** Event cards rendered in the category panel. */
  items: readonly EventCardProps[];
};

export type EventsSectionProps = {
  /** Categories shown in order. The first one is selected by default. */
  categories: readonly EventsSectionCategory[];
  /** Category id selected on first render. An unknown id falls back to the first category. */
  defaultCategory?: string;
  /** Message rendered when a category has no events. The caller supplies the language. */
  emptyMessage: string;
  className?: string;
};

const eventsSectionClass = ["w-full"] as const;

const eventsSectionGridClass = [
  "grid",
  "grid-cols-1",
  "sm:grid-cols-2",
  "md:grid-cols-3",
  "gap-6",
  "sm:gap-8",
] as const;

const eventsSectionEmptyClass = [
  "py-10",
  "text-center",
  "text-sm",
  "text-muted-foreground",
] as const;

/** Class string for the events section. */
export function eventsSectionVariants({
  className,
}: Pick<EventsSectionProps, "className"> = {}): string {
  return [...eventsSectionClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for one category event grid. */
export function eventsSectionGridVariants({
  className,
}: {
  className?: string;
} = {}): string {
  return [...eventsSectionGridClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the caller-supplied empty-category message. */
export function eventsSectionEmptyVariants({
  className,
}: {
  className?: string;
} = {}): string {
  return [...eventsSectionEmptyClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
