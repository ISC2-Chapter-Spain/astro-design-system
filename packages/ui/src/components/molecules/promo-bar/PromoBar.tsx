import { useId } from "react";
import { type PromoBarProps, promoBarVariants } from "./types";

const layerRadiusClass = "rounded-none sm:rounded-lg";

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
    <a
      id={id}
      href={href}
      data-slot="promo-bar"
      aria-labelledby={titleId}
      className={promoBarVariants({ className })}
    >
      <span
        aria-hidden="true"
        data-slot="promo-bar-scrim"
        className={`absolute inset-0 z-10 ${layerRadiusClass} bg-gradient-to-t from-foreground via-foreground/80 to-foreground/60`}
      />
      <img
        data-slot="promo-bar-image"
        src={imageSrc}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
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
        className="z-10 mt-10 inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-card px-6 py-2 text-base leading-none font-semibold whitespace-nowrap text-foreground shadow-md sm:mt-0 sm:ml-4 lg:ml-10"
      >
        {ctaLabel}
      </span>
    </a>
  );
}
