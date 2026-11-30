import { Stack } from "../../particles/stack";
import { LinkedInPostShell } from "../../templates/linked-in-post-shell";
import {
  type LinkedInPostSingleImageProps,
  linkedInPostSingleImageVariants,
} from "./types";

/**
 * Composes a single-image LinkedIn post on LinkedInPostShell.
 * Brand image, logo, and copy come from the caller. The post does not publish to LinkedIn.
 */
export function LinkedInPostSingleImage({
  id,
  homeHref,
  imageSrc,
  imageAlt,
  logoSrc,
  logoAlt,
  title,
  description,
  className,
}: LinkedInPostSingleImageProps) {
  return (
    <article
      data-slot="linked-in-post-single-image"
      className={linkedInPostSingleImageVariants({ className })}
    >
      <LinkedInPostShell
        id={id}
        media={
          <img
            data-slot="linked-in-post-single-image-media"
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover"
          />
        }
        safe={
          <Stack gap={4} className="mt-auto bg-background p-4 text-foreground">
            <a
              href={homeHref}
              data-slot="linked-in-post-single-image-home"
              className="inline-flex w-fit"
            >
              <img
                data-slot="linked-in-post-single-image-logo"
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
