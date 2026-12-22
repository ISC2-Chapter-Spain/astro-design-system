import { useId } from "react";
import { Link } from "../../atoms/link";
import { InsightCard } from "../../molecules/insight-card";
import {
  type InsightsSectionProps,
  insightsSectionGridVariants,
  insightsSectionHeaderVariants,
  insightsSectionVariants,
} from "./types";

const ctaClass = [
  "inline-flex",
  "items-center",
  "gap-2",
  "self-start",
  "whitespace-nowrap",
  "border-b-2",
  "border-transparent",
  "pb-1",
  "text-sm",
  "font-medium",
  "text-foreground",
  "transition-colors",
  "hover:border-brand-on-dark",
  "focus-visible:border-brand-on-dark",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "focus-visible:outline-none",
].join(" ");

/**
 * Shows a titled section of insights as a responsive card grid.
 * The title, optional header action, and every card value come from the caller.
 * The same component serves the home insights and the events related insights.
 */
export function InsightsSection({
  id,
  title,
  items,
  ctaLabel,
  ctaHref,
  className,
}: InsightsSectionProps) {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  const hasAction = Boolean(ctaLabel && ctaHref);

  return (
    <section
      data-slot="insights-section"
      aria-labelledby={titleId}
      className={insightsSectionVariants({ className })}
    >
      <div
        data-slot="insights-section-header"
        className={insightsSectionHeaderVariants({ hasAction })}
      >
        <h2
          id={titleId}
          data-slot="insights-section-title"
          className="text-2xl font-semibold text-foreground"
        >
          {title}
        </h2>
        {hasAction ? (
          <Link
            href={ctaHref}
            variant="foreground"
            underline={false}
            data-slot="insights-section-cta"
            className={`${ctaClass} rounded-none!`}
          >
            {ctaLabel}
            <ChevronRightMark />
          </Link>
        ) : null}
      </div>
      {items.length > 0 ? (
        <div
          data-slot="insights-section-grid"
          className={insightsSectionGridVariants()}
        >
          {items.map((item, index) => (
            <InsightCard
              key={`${item.href}-${item.title}-${index}`}
              {...item}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function ChevronRightMark() {
  return (
    <svg
      data-slot="insights-section-cta-chevron"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="pointer-events-none size-4 shrink-0"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
