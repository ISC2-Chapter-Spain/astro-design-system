import { buttonVariants } from "../../atoms/button";

export type PromoBarProps = {
  /** Destination of the card link. */
  href: string;
  /** Heading shown over the image. The caller supplies the language. */
  title: string;
  /** Supporting copy shown below the heading. The caller supplies the language. */
  description: string;
  /** Text shown in the presentational CTA pill. The caller supplies the language. */
  ctaLabel: string;
  /** Background image source. The caller supplies the asset. */
  imageSrc: string;
  /** Alternative text for the image. Pass an empty string when decorative. */
  imageAlt: string;
  /** Optional id for the card container. */
  id?: string;
  className?: string;
};

/**
 * Card container classes. The container is a plain element, so the leading
 * `flex`, the radius and the transition property keep the published card look
 * with the important marker, and the `has-[:focus-visible]` ring classes ring
 * the whole card while the title anchor inside it has keyboard focus.
 */
const promoBarClass = [
  "relative",
  "flex!",
  "aspect-square",
  "flex-col",
  "justify-end",
  "items-start",
  "px-6",
  "pb-6",
  "border",
  "border-border",
  "bg-muted",
  "text-white",
  "shadow-md",
  "rounded-none!",
  "transition-[transform,box-shadow]!",
  "duration-500",
  "hover:scale-102",
  "hover:shadow-lg",
  "has-[:focus-visible]:ring-2",
  "has-[:focus-visible]:ring-ring",
  "has-[:focus-visible]:ring-offset-2",
  "motion-reduce:transition-none!",
  "motion-reduce:hover:scale-100",
  "motion-reduce:hover:shadow-md",
  "sm:flex-row",
  "sm:items-center",
  "sm:aspect-auto",
  "sm:rounded-lg!",
  "sm:px-20",
  "sm:py-16",
  "lg:px-40",
] as const;

/** Class string for the promotional card container. */
export function promoBarVariants({
  className,
}: Pick<PromoBarProps, "className"> = {}): string {
  return [...promoBarClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/**
 * Classes for the title anchor. It keeps the white card text, carries the
 * published focus ring and stretches its overlay over the whole card, so the
 * link covers every layer while its name stays the visible title.
 */
const promoBarLinkClass = [
  "text-inherit!",
  "focus-visible:ring-offset-2",
  "after:absolute",
  "after:inset-0",
  "after:content-['']",
] as const;

/** Class string for the title anchor that stretches over the card. */
export function promoBarLinkVariants(): string {
  return promoBarLinkClass.join(" ");
}

/**
 * Layout of the presentational pill inside the card row.
 */
const promoBarCtaLayoutClass = [
  "z-10",
  "pointer-events-none",
  "mt-10",
  "shrink-0",
  "sm:mt-0",
  "sm:ml-4",
  "lg:ml-10",
] as const;

/**
 * Pill declarations that differ from the `outline` Button base: full radius,
 * card surface, base-size text, auto height and the 6/2 spacing. The important
 * marker keeps them independent of the utility order in the built stylesheet.
 */
const promoBarCtaOverrideClass = [
  "rounded-full!",
  "bg-card!",
  "px-6!",
  "py-2",
  "h-auto!",
  "text-base!",
  "leading-none",
  "font-semibold!",
  "shadow-md",
] as const;

/**
 * Class string for the presentational CTA pill.
 * The base comes from `buttonVariants`, so the pill follows the Button contract.
 */
export function promoBarCtaVariants({
  className,
}: Pick<PromoBarProps, "className"> = {}): string {
  return buttonVariants({
    variant: "outline",
    size: "lg",
    className: [
      ...promoBarCtaLayoutClass,
      ...promoBarCtaOverrideClass,
      className,
    ]
      .filter((entry): entry is string => Boolean(entry))
      .join(" "),
  });
}
