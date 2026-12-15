import type { InsightCardProps } from "../../molecules/insight-card";

const insightsSectionClass = [
  "w-full",
  "bg-background",
  "px-4",
  "py-10",
] as const;

const insightsSectionHeaderClass = [
  "mb-8",
  "w-full",
  "space-y-6",
  "sm:mb-10",
  "sm:space-y-4",
  "md:flex",
  "md:flex-row",
  "md:items-end",
] as const;

const insightsSectionGridClass = [
  "flex",
  "flex-col",
  "space-y-5",
  "md:grid",
  "md:grid-cols-3",
  "md:gap-8",
  "md:space-y-0",
] as const;

export type InsightsSectionProps = {
  /** Id of the title. Generated when omitted. */
  id?: string;
  /** Section title. The caller supplies the language. */
  title: string;
  /** Insights rendered as cards. The caller supplies every card value. */
  items: readonly InsightCardProps[];
  /** Header action text. Renders only when both label and href are present. */
  ctaLabel?: string;
  /** Header action destination. Renders only when both label and href are present. */
  ctaHref?: string;
  className?: string;
};

/** Class string for the insights section. */
export function insightsSectionVariants({
  className,
}: Pick<InsightsSectionProps, "className"> = {}): string {
  return [...insightsSectionClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the section header. */
export function insightsSectionHeaderVariants({
  hasAction = false,
  className,
}: {
  hasAction?: boolean;
  className?: string;
} = {}): string {
  return [
    ...insightsSectionHeaderClass,
    ...(hasAction ? ["md:justify-between"] : []),
    className,
  ]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the responsive insights grid. */
export function insightsSectionGridVariants({
  className,
}: {
  className?: string;
} = {}): string {
  return [...insightsSectionGridClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
