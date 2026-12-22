import type { ReactNode } from "react";

/** An image icon rendered as a plain image element with `object-contain`. */
export type SiteHeaderIconSubmenuImageIcon = {
  src: string;
  alt: string;
};

/** An icon is either an inline SVG node or an image URL. */
export type SiteHeaderIconSubmenuIcon =
  | ReactNode
  | SiteHeaderIconSubmenuImageIcon;

/** One destination of an icon grid inside a SiteHeaderMenu. */
export type SiteHeaderIconSubmenuItem = {
  icon: SiteHeaderIconSubmenuIcon;
  title: string;
  description: string;
  href: string;
};

export type SiteHeaderIconSubmenuProps = {
  /** Optional block title, rendered as an uppercase level-two heading. The caller supplies the language. */
  title?: string;
  /** Icon links rendered in the given order. */
  items: readonly SiteHeaderIconSubmenuItem[];
  className?: string;
};

export const siteHeaderIconSubmenuClass = [
  "flex",
  "flex-col",
  "gap-4",
] as const;

export const siteHeaderIconSubmenuTitleClass = [
  "text-xs",
  "tracking-wide",
  "text-muted-foreground",
  "uppercase",
] as const;

export const siteHeaderIconSubmenuListClass = [
  "grid",
  "grid-cols-2",
  "gap-4",
] as const;

export const siteHeaderIconSubmenuLinkClass = [
  "flex!",
  "items-center",
  "gap-3",
  "rounded",
  "px-0!",
  "py-1!",
  "text-left",
  "hover:text-link-blue",
  "focus-visible:ring-primary!",
] as const;

export const siteHeaderIconSubmenuItemTitleClass = ["w-full"] as const;

export const siteHeaderIconSubmenuDescriptionClass = [
  "body-s",
  "text-muted-foreground",
  "line-clamp-2",
] as const;

export const siteHeaderIconSubmenuImageClass = ["object-contain"] as const;

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the block: a vertical column that grows with its grid cell. */
export function siteHeaderIconSubmenuVariants({
  className,
}: Pick<SiteHeaderIconSubmenuProps, "className"> = {}): string {
  return join(siteHeaderIconSubmenuClass, className);
}

/** Class string for the optional title, at the house eyebrow scale. */
export function siteHeaderIconSubmenuTitleVariants(): string {
  return siteHeaderIconSubmenuTitleClass.join(" ");
}

/** Class string for the item grid. */
export function siteHeaderIconSubmenuListVariants(): string {
  return siteHeaderIconSubmenuListClass.join(" ");
}

/** Class string for one item link: a row with the blue hover and the primary focus ring. */
export function siteHeaderIconSubmenuLinkVariants(): string {
  return siteHeaderIconSubmenuLinkClass.join(" ");
}

/** Class string for the item title. */
export function siteHeaderIconSubmenuItemTitleVariants(): string {
  return siteHeaderIconSubmenuItemTitleClass.join(" ");
}

/** Class string for the item description, at the house body scale. */
export function siteHeaderIconSubmenuDescriptionVariants(): string {
  return siteHeaderIconSubmenuDescriptionClass.join(" ");
}

/** Class string for an image icon. */
export function siteHeaderIconSubmenuImageVariants(): string {
  return siteHeaderIconSubmenuImageClass.join(" ");
}
