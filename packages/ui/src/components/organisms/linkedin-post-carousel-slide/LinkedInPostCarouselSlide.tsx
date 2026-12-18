import { Stack } from "../../particles/stack";
import {
  type LinkedInPostCarouselSlideProps,
  linkedInPostCarouselSlideCanvasVariants,
  linkedInPostCarouselSlideVariants,
} from "./types";

/**
 * Renders one LinkedIn carousel slide on its own square canvas.
 * Brand image, logo, slide label, and copy come from the caller. The slide does not publish to LinkedIn.
 */
export function LinkedInPostCarouselSlide({
  id,
  homeHref,
  imageSrc,
  imageAlt,
  logoSrc,
  logoAlt,
  slideLabel,
  title,
  description,
  className,
}: LinkedInPostCarouselSlideProps) {
  return (
    <article
      data-slot="linked-in-post-carousel-slide"
      className={linkedInPostCarouselSlideVariants({ className })}
    >
      <div
        id={id}
        data-slot="linked-in-post-shell"
        className={linkedInPostCarouselSlideCanvasVariants()}
      >
        <div
          data-slot="linked-in-post-shell-media"
          className="absolute inset-0"
        >
          <img
            data-slot="linked-in-post-carousel-slide-media"
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover"
          />
        </div>
        <div
          data-slot="linked-in-post-shell-safe"
          className="relative flex h-full w-full flex-col p-6"
        >
          <Stack gap={4} className="mt-auto bg-background p-4 text-foreground">
            <p
              data-slot="linked-in-post-carousel-slide-label"
              className="font-sans text-sm text-foreground"
            >
              {slideLabel}
            </p>
            <a
              href={homeHref}
              data-slot="linked-in-post-carousel-slide-home"
              className="inline-flex w-fit"
            >
              <img
                data-slot="linked-in-post-carousel-slide-logo"
                src={logoSrc}
                alt={logoAlt}
                className="h-8 w-auto"
              />
            </a>
            <h2 className="font-sans text-xl font-semibold text-foreground">
              {title}
            </h2>
            {description ? (
              <p className="font-sans text-sm text-foreground">{description}</p>
            ) : null}
          </Stack>
        </div>
      </div>
    </article>
  );
}
