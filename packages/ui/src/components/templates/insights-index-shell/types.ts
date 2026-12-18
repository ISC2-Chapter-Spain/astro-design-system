import type { ReactNode } from "react";
import type { InsightCardProps } from "../../molecules/insight-card";

const insightsIndexShellClass = [
  "mx-auto",
  "flex",
  "w-full",
  "max-w-5xl",
  "flex-col",
  "gap-8",
  "px-4",
  "py-10",
] as const;

const insightsIndexShellGridClass = [
  "grid",
  "grid-cols-1",
  "gap-8",
  "sm:grid-cols-2",
  "md:grid-cols-3",
] as const;

export type InsightsIndexShellProps = {
  /** Page title. Rendered once as the h1. */
  title: string;
  /** Optional intro paragraph shown under the title. */
  intro?: string;
  /** Article teasers. Each item renders the InsightCard molecule. */
  items: readonly InsightCardProps[];
  /** Text shown in place of the grid when the listing has no items. */
  emptyLabel: string;
  /** Banner region. The caller supplies the header organism. */
  header?: ReactNode;
  /** Closing region. The caller supplies the footer organism. */
  footer?: ReactNode;
  /** Id of the root. Omitted when the caller does not need one. */
  id?: string;
  className?: string;
};

/** Class string for the shell content column. */
export function insightsIndexShellVariants({
  className,
}: Pick<InsightsIndexShellProps, "className"> = {}): string {
  return [...insightsIndexShellClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the listing grid. */
export function insightsIndexShellGridVariants(): string {
  return insightsIndexShellGridClass.join(" ");
}
