import { EventCard, type EventCardProps } from "../../molecules/event-card";
import { EventCategoryTabs } from "../../molecules/event-category-tabs";
import {
  type EventsSectionCategory,
  type EventsSectionProps,
  eventsSectionEmptyVariants,
  eventsSectionGridVariants,
  eventsSectionVariants,
} from "./types";

function renderCategoryPanel(
  category: EventsSectionCategory,
  emptyMessage: string,
) {
  if (category.items.length === 0) {
    return (
      <p
        data-slot="events-section-empty"
        className={eventsSectionEmptyVariants()}
      >
        {emptyMessage}
      </p>
    );
  }

  return (
    <div
      data-slot="events-section-grid"
      className={eventsSectionGridVariants()}
    >
      {category.items.map((item, index) => (
        <EventCard key={`${item.href}-${item.title}-${index}`} {...item} />
      ))}
    </div>
  );
}

export function EventsSection({
  categories,
  defaultCategory,
  emptyMessage,
  className,
}: EventsSectionProps) {
  return (
    <section
      data-slot="events-section"
      className={eventsSectionVariants({ className })}
    >
      <EventCategoryTabs<EventCardProps>
        categories={categories}
        defaultCategory={defaultCategory}
        renderPanel={(category) => renderCategoryPanel(category, emptyMessage)}
      />
    </section>
  );
}
