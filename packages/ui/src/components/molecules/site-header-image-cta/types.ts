export const siteHeaderImageCtaTitleTags = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
] as const;

export type SiteHeaderImageCtaTitleTag =
  (typeof siteHeaderImageCtaTitleTags)[number];

export type SiteHeaderImageCtaImage = {
  src: string;
  alt: string;
};

export type SiteHeaderImageCtaProps = {
  /** Destination followed when the whole block is clicked. */
  href: string;
  /** Card title rendered inside the bottom text block. The caller supplies the language. */
  title: string;
  /** CTA label under the title. */
  linkText: string;
  /** Background image slot; pass an empty alt when the image is decorative. */
  image: SiteHeaderImageCtaImage;
  /** Heading tag for the title; defaults to h2. */
  titleAs?: SiteHeaderImageCtaTitleTag;
  className?: string;
};

export const siteHeaderImageCtaClass = [
  "group",
  "flex!",
  "relative",
  "bg-dark-blue",
  "rounded-lg!",
  "aspect-square",
  "w-full",
  "max-w-246",
  "max-h-246",
  "overflow-hidden",
] as const;

export const siteHeaderImageCtaOverlayClass = [
  "absolute",
  "inset-0",
  "bg-gradient-to-t",
  "from-black-100",
  "z-1",
] as const;

export const siteHeaderImageCtaImageClass = [
  "w-full",
  "h-full",
  "object-cover",
] as const;

export const siteHeaderImageCtaBodyClass = [
  "absolute",
  "left-4",
  "right-4",
  "bottom-4",
  "z-1",
  "overflow-hidden",
  "text-white-00",
] as const;

export const siteHeaderImageCtaTitleClass = [
  "mb-4",
  "body-l",
  "tracking-promo-banner-heading",
  "font-normal",
  "w-214",
  "line-clamp-2",
] as const;

export const siteHeaderImageCtaLinkTextClass = [
  "cta",
  "tracking-promo-banner-link",
  "mt-4",
  "sm:mt-0",
  "focus-underline-dark-green",
  "with-chevron",
  "group-focus-visible:underline",
] as const;

function join(base: readonly string[], className?: string): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the whole clickable block. */
export function siteHeaderImageCtaVariants({
  className,
}: Pick<SiteHeaderImageCtaProps, "className"> = {}): string {
  return join(siteHeaderImageCtaClass, className);
}

/** Class string for the gradient scrim over the image. */
export function siteHeaderImageCtaOverlayVariants(): string {
  return join(siteHeaderImageCtaOverlayClass);
}

/** Class string for the background image. */
export function siteHeaderImageCtaImageVariants(): string {
  return join(siteHeaderImageCtaImageClass);
}

/** Class string for the bottom text block. */
export function siteHeaderImageCtaBodyVariants(): string {
  return join(siteHeaderImageCtaBodyClass);
}

/** Class string for the title. */
export function siteHeaderImageCtaTitleVariants(): string {
  return join(siteHeaderImageCtaTitleClass);
}

/** Class string for the CTA label. */
export function siteHeaderImageCtaLinkTextVariants(): string {
  return join(siteHeaderImageCtaLinkTextClass);
}
