import type { ReactNode } from "react";

const insightsArticleShellClass = [
  "mx-auto",
  "flex",
  "w-full",
  "max-w-3xl",
  "flex-col",
  "gap-8",
  "px-4",
  "py-10",
] as const;

const insightsArticleShellMetaClass = [
  "flex",
  "flex-wrap",
  "items-center",
  "gap-x-2",
  "font-sans",
  "text-sm",
  "text-muted-foreground",
] as const;

const insightsArticleShellNavListClass = [
  "flex",
  "flex-col",
  "gap-2",
  "sm:flex-row",
  "sm:justify-between",
] as const;

/** One neighbouring article entry in the previous/next navigation. */
export type InsightsArticleShellLink = {
  /** Link text, including any direction word the caller wants to show. */
  label: string;
  /** Destination of the link. */
  href: string;
};

/** Cover image of the article. The alt text is required and must not be blank. */
export type InsightsArticleShellCover = {
  src: string;
  alt: string;
};

export type InsightsArticleShellProps = {
  /** Article title. Rendered once as the h1. */
  title: string;
  /** Optional category line shown above the title. */
  category?: string;
  /** Optional prepared author string. */
  author?: string;
  /** Optional prepared date string. The caller formats it. */
  date?: string;
  /** Optional prepared reading-time string. */
  readingTime?: string;
  /** Optional cover image. With no cover the shell renders no figure. */
  cover?: InsightsArticleShellCover;
  /** Optional previous article entry. */
  previous?: InsightsArticleShellLink;
  /** Optional next article entry. */
  next?: InsightsArticleShellLink;
  /** Accessible name of the previous/next navigation. Required when an entry exists. */
  navLabel?: string;
  /** Banner region. The caller supplies the header organism. */
  header?: ReactNode;
  /** Closing region. The caller supplies the footer organism. */
  footer?: ReactNode;
  /** Article body. The shell wraps it in the Prose molecule. */
  children?: ReactNode;
  /** Id of the root. Omitted when the caller does not need one. */
  id?: string;
  className?: string;
};

/** Class string for the shell content column. */
export function insightsArticleShellVariants({
  className,
}: Pick<InsightsArticleShellProps, "className"> = {}): string {
  return [...insightsArticleShellClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the metadata row. */
export function insightsArticleShellMetaVariants(): string {
  return insightsArticleShellMetaClass.join(" ");
}

/** Class string for the previous/next list. */
export function insightsArticleShellNavListVariants(): string {
  return insightsArticleShellNavListClass.join(" ");
}
