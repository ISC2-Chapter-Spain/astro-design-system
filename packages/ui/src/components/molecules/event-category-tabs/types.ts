import type { ReactNode } from "react";

export type EventCategoryTabsCategory<T = unknown> = {
  /** Stable category id used to wire the trigger and its panel. */
  id: string;
  /** Visible tab label. The caller supplies the language. */
  label: string;
  /** Items rendered by the panel contract. */
  items: readonly T[];
};

export type EventCategoryTabsProps<T = unknown> = {
  /** Categories shown in order. The first one is selected by default. */
  categories: readonly EventCategoryTabsCategory<T>[];
  /** Category id selected on first render. An unknown id falls back to the first category. */
  defaultCategory?: string;
  /** Renders the visible panel for one category. */
  renderPanel: (category: EventCategoryTabsCategory<T>) => ReactNode;
  className?: string;
};

type EventCategoryTabsClassProps = {
  className?: string;
};

const eventCategoryTabsClass = ["w-full"] as const;

/** Class string for the category tab bar and its panels. */
export function eventCategoryTabsVariants({
  className,
}: EventCategoryTabsClassProps = {}): string {
  return [...eventCategoryTabsClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
