import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../atoms/tabs";
import {
  type EventCategoryTabsCategory,
  type EventCategoryTabsProps,
  eventCategoryTabsVariants,
} from "./types";

function resolveInitialCategory<T>(
  categories: readonly EventCategoryTabsCategory<T>[],
  defaultCategory: string | undefined,
): string | undefined {
  if (
    defaultCategory &&
    categories.some((category) => category.id === defaultCategory)
  ) {
    return defaultCategory;
  }
  return categories[0]?.id;
}

/**
 * Shows one horizontal category bar over its panels.
 * The labels, items, and panel content come from the caller.
 * The bar scrolls on one row, keeps every trigger focusable, and wires each tab to a real panel.
 */
export function EventCategoryTabs<T = unknown>({
  categories,
  defaultCategory,
  renderPanel,
  className,
}: EventCategoryTabsProps<T>) {
  const [activeId, setActiveId] = useState<string | undefined>(() =>
    resolveInitialCategory(categories, defaultCategory),
  );

  return (
    <div
      data-slot="event-category-tabs"
      className={eventCategoryTabsVariants({ className })}
    >
      <Tabs value={activeId} onValueChange={setActiveId}>
        <TabsList variant="bar">
          {categories.map((category) => (
            <TabsTrigger key={category.id} value={category.id} variant="bar">
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent
            key={category.id}
            value={category.id}
            variant="bar"
            forceMount
            hidden={category.id !== activeId}
          >
            {renderPanel(category)}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
