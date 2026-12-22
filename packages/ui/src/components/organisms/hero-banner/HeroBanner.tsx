import { useId } from "react";
import { Image } from "../../atoms/image";
import { type HeroBannerProps, heroBannerVariants } from "./types";

/**
 * Shows the general page masthead with its title and image.
 * Every string and the image source come from the caller.
 * It renders only the title and image.
 */
export function HeroBanner({
  id,
  title,
  imageSrc,
  imageAlt,
  className,
}: HeroBannerProps) {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  return (
    <section
      data-slot="hero-banner"
      aria-labelledby={titleId}
      className={heroBannerVariants({ className })}
    >
      <div
        data-slot="hero-banner-content"
        className="min-w-0 px-4 pt-8 pb-14 md:flex-1 md:pt-0 md:pr-24 md:pb-20 md:pl-16"
      >
        <h1
          id={titleId}
          data-slot="hero-banner-title"
          className="mt-1 text-3xl leading-tight font-bold tracking-tight break-words text-foreground md:text-4xl"
        >
          {title}
        </h1>
      </div>
      <div
        data-slot="hero-banner-media"
        className="relative aspect-4/3 w-full md:aspect-square md:w-148 md:shrink-0"
      >
        <Image
          data-slot="hero-banner-image"
          src={imageSrc}
          alt={imageAlt}
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    </section>
  );
}
