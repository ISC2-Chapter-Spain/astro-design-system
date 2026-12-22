const searchGuidanceClass = [
  "flex",
  "w-full",
  "flex-col",
  "gap-8",
  "px-5",
  "pb-14",
  "md:flex-row",
  "md:px-[7.5rem]",
  "lg:pb-[4.375rem]",
  "xl:px-[9rem]",
] as const;

const searchGuidanceGroupClass = [
  "flex",
  "min-w-0",
  "flex-1",
  "flex-col",
] as const;

const searchGuidanceOrderClass = {
  tips: "max-md:order-2",
  recommended: "max-md:order-3",
  quick: "max-md:order-1",
} as const;

const searchGuidanceLabelClass = [
  "flex",
  "w-full",
  "border-b",
  "border-border",
  "pb-2",
  "text-xs",
  "tracking-wide",
  "text-muted-foreground",
  "uppercase",
] as const;

const searchGuidanceTipsClass = [
  "mt-3",
  "flex",
  "list-inside",
  "list-disc",
  "flex-col",
  "gap-3",
  "text-sm",
] as const;

const searchGuidanceLinksClass = [
  "mt-3",
  "grid",
  "gap-x-8",
  "gap-y-3",
] as const;

const searchGuidanceQuickLinksClass = [
  ...searchGuidanceLinksClass,
  "md:grid-cols-2",
] as const;

const searchGuidanceLinkClass = [
  "flex!",
  "items-center",
  "gap-2",
  "text-sm",
  "text-foreground",
] as const;

const searchGuidanceChevronClass = ["size-4", "shrink-0"] as const;

/** One destination of a guidance link list. The label comes from the caller. */
export type SearchGuidanceLink = {
  label: string;
  href: string;
  /** Opens the destination in a new browsing context. */
  external?: boolean;
};

export type SearchGuidanceProps = {
  /** Label of the tips group. The caller supplies the language. */
  tipsLabel: string;
  /** Plain-text tips, each list item. An empty list drops the group. */
  tips: readonly string[];
  /** Label of the recommended links group. */
  recommendedLabel: string;
  /** Recommended destinations. An empty list drops the group. */
  recommended: readonly SearchGuidanceLink[];
  /** Label of the quick access links group. */
  quickLabel: string;
  /** Quick access destinations, each with a decorative chevron. */
  quickLinks: readonly SearchGuidanceLink[];
  className?: string;
};

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the guidance row: three groups side by side from the medium breakpoint. */
export function searchGuidanceVariants({
  className,
}: Pick<SearchGuidanceProps, "className"> = {}): string {
  return join(searchGuidanceClass, className);
}

/**
 * Class string for one guidance group. Below the medium breakpoint the groups
 * stack with the quick access group first, then the tips, then the
 * recommended links, while the DOM keeps tips, recommended, quick at every
 * width.
 */
export function searchGuidanceGroupVariants(
  order: keyof typeof searchGuidanceOrderClass,
  className?: string,
): string {
  return join(
    [...searchGuidanceGroupClass, searchGuidanceOrderClass[order]],
    className,
  );
}

/** Class string for a group label: house eyebrow treatment with a bottom rule. */
export function searchGuidanceLabelVariants(): string {
  return searchGuidanceLabelClass.join(" ");
}

/** Class string for the tips list. */
export function searchGuidanceTipsVariants(): string {
  return searchGuidanceTipsClass.join(" ");
}

/** Class string for a link list. The quick access list splits into two columns from the medium breakpoint. */
export function searchGuidanceLinksVariants(quick = false): string {
  return (
    quick ? searchGuidanceQuickLinksClass : searchGuidanceLinksClass
  ).join(" ");
}

/** Class string for one guidance link. */
export function searchGuidanceLinkVariants(): string {
  return searchGuidanceLinkClass.join(" ");
}

/** Class string for the decorative chevron of a quick access link. */
export function searchGuidanceChevronVariants(): string {
  return searchGuidanceChevronClass.join(" ");
}
