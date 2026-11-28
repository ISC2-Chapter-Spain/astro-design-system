import type { BadgeVariant } from "../../atoms/badge";

const insightsOrEventsSectionClass = [
  "w-full",
  "bg-background",
  "px-4",
  "py-10",
] as const;

export type InsightsOrEventsItem = {
  /** Short category. The caller supplies the language. */
  badge: string;
  /** Badge style. Defaults to the secondary fill. */
  badgeVariant?: BadgeVariant;
  /** Teaser title. The caller supplies the language. */
  title: string;
  /** Supporting text. The caller supplies the language. */
  text: string;
  href: string;
  /** Link text. The caller supplies the language. */
  linkLabel: string;
};

export type InsightsOrEventsSectionProps = {
  /** Id of the title. Generated when omitted. */
  id?: string;
  /** Section title. The caller supplies the language. */
  title: string;
  /** Insights or events. The caller supplies the language. */
  items: readonly InsightsOrEventsItem[];
  className?: string;
};

/** Class string for the insights or events section. */
export function insightsOrEventsSectionVariants({
  className,
}: Pick<InsightsOrEventsSectionProps, "className"> = {}): string {
  return [...insightsOrEventsSectionClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
