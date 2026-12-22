import { useId } from "react";
import { Image } from "../../atoms/image";
import { Link } from "../../atoms/link";
import {
  type PromoBarProps,
  promoBarCtaVariants,
  promoBarVariants,
} from "./types";

const layerRadiusClass = "rounded-none sm:rounded-lg";

/**
 * Shows one promotional card.
 * The card anchor is the `Link` atom without underline, the background image is
 * the `Image` atom and the CTA pill takes its classes from `buttonVariants`.
 */
export function PromoBar({
  href,
  title,
  description,
  ctaLabel,
  imageSrc,
  imageAlt,
  id,
  className,
}: PromoBarProps) {
  const titleId = useId();

  return (
    <Link
      id={id}
      href={href}
      underline={false}
      data-slot="promo-bar"
      aria-labelledby={titleId}
      className={promoBarVariants({ className })}
    >
      <span
        aria-hidden="true"
        data-slot="promo-bar-scrim"
        className={`absolute inset-0 z-10 ${layerRadiusClass} bg-gradient-to-t from-foreground via-foreground/80 to-foreground/60`}
      />
      <Image
        data-slot="promo-bar-image"
        src={imageSrc}
        alt={imageAlt}
        className={`absolute inset-0 z-0 h-full w-full object-cover ${layerRadiusClass}`}
      />
      <div data-slot="promo-bar-content" className="z-10 min-w-0 sm:flex-1">
        <h2
          id={titleId}
          data-slot="promo-bar-title"
          className="line-clamp-3 text-2xl leading-tight font-bold tracking-tight"
        >
          {title}
        </h2>
        <p
          data-slot="promo-bar-description"
          className="mt-4 line-clamp-[8] text-base leading-relaxed"
        >
          {description}
        </p>
      </div>
      <span
        aria-hidden="true"
        data-slot="promo-bar-cta"
        className={promoBarCtaVariants()}
      >
        {ctaLabel}
      </span>
    </Link>
  );
}
