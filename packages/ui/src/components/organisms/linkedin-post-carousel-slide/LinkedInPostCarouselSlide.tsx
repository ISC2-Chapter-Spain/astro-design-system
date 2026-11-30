import { Stack } from "../../particles/stack";
import { LinkedInPostShell } from "../../templates/linked-in-post-shell";
import {
  type LinkedInPostCarouselSlideProps,
  linkedInPostCarouselSlideVariants,
} from "./types";

/**
 * Composes one LinkedIn carousel slide on LinkedInPostShell.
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
      <LinkedInPostShell
        id={id}
        media={
          <img
            data-slot="linked-in-post-carousel-slide-media"
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover"
          />
        }
        safe={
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
        }
      />
    </article>
  );
}
