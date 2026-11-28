import { useId } from "react";
import { ContentCard } from "../../molecules/content-card";
import { Stack } from "../../particles/stack";
import {
  type InsightsOrEventsSectionProps,
  insightsOrEventsSectionVariants,
} from "./types";

/**
 * Shows a row of chapter insights or events.
 * The title and each teaser come from the caller.
 * The section does not load a feed.
 */
export function InsightsOrEventsSection({
  id,
  title,
  items,
  className,
}: InsightsOrEventsSectionProps) {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  return (
    <section
      data-slot="insights-or-events-section"
      aria-labelledby={titleId}
      className={insightsOrEventsSectionVariants({ className })}
    >
      <Stack gap={4}>
        <h2 id={titleId} className="text-xl font-semibold text-foreground">
          {title}
        </h2>
        {items.length > 0 ? (
          <Stack direction="row" gap={4} className="flex-wrap">
            {items.map((item) => (
              <div
                key={`${item.href}-${item.title}`}
                className="w-full max-w-sm md:w-96"
              >
                <ContentCard
                  badge={item.badge}
                  badgeVariant={item.badgeVariant}
                  title={item.title}
                  text={item.text}
                  href={item.href}
                  linkLabel={item.linkLabel}
                />
              </div>
            ))}
          </Stack>
        ) : null}
      </Stack>
    </section>
  );
}
