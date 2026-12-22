import type { BadgeVariant } from "../../atoms/badge";

/** Heading levels an event card title can take from the caller's outline. */
export type EventCardHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** One labelled detail row inside the card. Both strings come from the caller. */
export type EventCardDetail = {
  /** Row key shown on the left. The caller supplies the language. */
  label: string;
  /** Row value shown on the right. The caller supplies the language. */
  value: string;
};

export type EventCardProps = {
  /** Destination of the whole card. */
  href: string;
  /** Card title. The caller supplies the language. */
  title: string;
  /** Image slot source. The package does not ship story assets. */
  imageSrc: string;
  /** Meaningful description, or an empty string for a decorative image. */
  imageAlt: string;
  /** Badge label pinned to the top-left corner. The caller supplies the language. */
  badgeLabel: string;
  /** Badge variant. Defaults to the dark brand fill so white text clears AA. */
  badgeVariant?: BadgeVariant;
  /** Labelled detail rows under the title. */
  details: readonly EventCardDetail[];
  /** Opens the link in a new tab with a safe rel. Defaults to false. */
  external?: boolean;
  /** Heading tag for the title. Omit to render a non-heading element. */
  headingLevel?: EventCardHeadingLevel;
  className?: string;
};

const eventCardBaseClass = [
  "relative",
  "flex!",
  "w-full",
  "min-w-0",
  "flex-col",
  "rounded-lg!",
  "bg-card",
  "px-6",
  "pb-10",
  "text-card-foreground!",
  "shadow-xl",
  "transition-shadow",
  "hover:shadow-2xl",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "focus-visible:ring-offset-2",
] as const;

/**
 * Reserves the positioned image box: 68 spacing units of image height plus the
 * image top offset (5 units, 9 from sm), so the spacer follows the image size.
 */
export const eventCardTitleAreaClass =
  "flex flex-col grow justify-end pt-73 sm:pt-77 md:pt-73";

export const eventCardTitleClass =
  "line-clamp-2 min-w-0 break-words text-base leading-snug font-semibold md:text-lg";

export const eventCardBadgeWrapClass =
  "absolute top-6 left-6 right-6 z-10 flex flex-row flex-wrap gap-2";

export const eventCardDetailsClass = "mt-6";

export const eventCardDetailClass =
  "flex min-w-0 items-center border-t border-border py-2.5";

export const eventCardDetailLabelClass =
  "shrink-0 text-xs leading-normal font-semibold tracking-wide text-muted-foreground uppercase";

export const eventCardDetailValueClass =
  "min-w-0 grow text-right text-sm leading-normal break-words text-foreground";

/** Class string for the event card anchor. */
export function eventCardVariants({
  className,
}: Pick<EventCardProps, "className"> = {}): string {
  return [...eventCardBaseClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
