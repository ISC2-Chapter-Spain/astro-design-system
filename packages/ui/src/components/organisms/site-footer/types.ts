const siteFooterClass = ["w-full", "bg-foreground", "text-background"] as const;

const siteFooterInnerClass = [
  "mx-auto",
  "flex",
  "w-full",
  "max-w-6xl",
  "flex-col",
  "gap-10",
  "px-4",
  "py-10",
  "md:gap-14",
  "md:px-16",
  "md:py-20",
] as const;

const siteFooterBrandClass = [
  "flex",
  "w-fit",
  "items-center",
  "gap-4",
  "rounded-sm",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-background",
] as const;

const siteFooterLogoClass = ["h-10", "w-auto", "md:h-12"] as const;

const siteFooterMiddleClass = [
  "flex",
  "flex-col-reverse",
  "gap-8",
  "border-y",
  "border-background/20",
  "py-8",
  "md:flex-row",
  "md:gap-16",
  "md:py-12",
] as const;

const siteFooterTaglineClass = [
  "max-w-xs",
  "text-2xl",
  "font-medium",
  "leading-tight",
  "md:mt-auto",
] as const;

const siteFooterGroupsClass = [
  "flex",
  "flex-col",
  "md:ml-auto",
  "md:min-w-80",
] as const;

const siteFooterGroupClass = [
  "border-b",
  "border-background/20",
  "py-4",
  "md:py-6",
] as const;

const siteFooterGroupLabelClass = [
  "flex",
  "w-full",
  "cursor-pointer",
  "list-none",
  "items-center",
  "justify-between",
  "gap-3",
  "text-lg",
  "text-brand-on-dark",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-background",
  "[&::-webkit-details-marker]:hidden",
] as const;

const siteFooterGroupCaretClass = [
  "rounded-full",
  "border",
  "border-background/40",
  "px-3",
  "py-1",
  "text-xs",
  "leading-none",
  "transition-transform",
  "group-open:rotate-180",
] as const;

const siteFooterGroupLinksClass = [
  "flex",
  "flex-col",
  "items-start",
  "gap-2",
  "pt-4",
] as const;

const siteFooterLinkClass = [
  "inline",
  "rounded-sm",
  "transition-colors",
  "text-background",
  "hover:text-background/80",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-background",
] as const;

const siteFooterBottomClass = [
  "flex",
  "flex-col",
  "gap-8",
  "md:flex-row",
  "md:items-center",
  "md:justify-between",
] as const;

const siteFooterLegalClass = [
  "flex",
  "max-w-2xl",
  "flex-col",
  "gap-2",
  "text-sm",
  "text-background/70",
] as const;

const siteFooterSocialClass = [
  "flex",
  "flex-wrap",
  "items-center",
  "gap-4",
  "md:justify-end",
] as const;

const siteFooterSocialLinkClass = [
  "inline-flex",
  "rounded-full",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-background",
] as const;

const siteFooterSocialIconClass = ["h-6", "w-6"] as const;

/** One destination in a footer group. The label comes from the caller. */
export type SiteFooterLink = {
  label: string;
  href: string;
};

/** A named set of footer destinations. The group label names its disclosure. */
export type SiteFooterGroup = {
  label: string;
  links: readonly SiteFooterLink[];
};

/** Networks the footer ships a built-in glyph for. */
export type SiteFooterSocialNetwork = "linkedin";

/** One social destination. The label names the link; the icon is built-in art or caller art. */
export type SiteFooterSocialLink = {
  label: string;
  href: string;
} & (
  | {
      /** Built-in glyph drawn with the current text colour on a transparent background. */
      network: SiteFooterSocialNetwork;
      /** Caller art. When present it wins over the built-in glyph. */
      iconSrc?: string;
    }
  | {
      network?: undefined;
      /** Caller art for a destination the footer ships no glyph for. */
      iconSrc: string;
    }
);

export type SiteFooterProps = {
  /** Accessible name of the footer. The caller supplies the language. */
  label: string;
  groups: readonly SiteFooterGroup[];
  /** Legal line under the groups. The caller supplies the language. */
  legal: string;
  /** Brand lockup shown first. Renders only when `logoSrc` is supplied. */
  logoSrc?: string;
  /** Alternative text of the brand lockup. Required by axe when `logoSrc` is set. */
  logoAlt?: string;
  /** Wraps the brand lockup in a link when supplied. */
  logoHref?: string;
  /** Statement next to the groups. The caller supplies the language. */
  tagline?: string;
  /** Optional sitemap destination next to the legal line. */
  sitemap?: SiteFooterLink;
  /** Social icon links in the bottom band. */
  socialLinks?: readonly SiteFooterSocialLink[];
  className?: string;
};

/** Class string for the chapter footer. */
export function siteFooterVariants({
  className,
}: Pick<SiteFooterProps, "className"> = {}): string {
  return [...siteFooterClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Layout classes for the footer body. Exposed for the component only. */
export const siteFooterParts = {
  inner: siteFooterInnerClass.join(" "),
  brand: siteFooterBrandClass.join(" "),
  logo: siteFooterLogoClass.join(" "),
  middle: siteFooterMiddleClass.join(" "),
  tagline: siteFooterTaglineClass.join(" "),
  groups: siteFooterGroupsClass.join(" "),
  group: siteFooterGroupClass.join(" "),
  groupLabel: siteFooterGroupLabelClass.join(" "),
  groupCaret: siteFooterGroupCaretClass.join(" "),
  groupLinks: siteFooterGroupLinksClass.join(" "),
  link: siteFooterLinkClass.join(" "),
  bottom: siteFooterBottomClass.join(" "),
  legal: siteFooterLegalClass.join(" "),
  social: siteFooterSocialClass.join(" "),
  socialLink: siteFooterSocialLinkClass.join(" "),
  socialIcon: siteFooterSocialIconClass.join(" "),
} as const;
