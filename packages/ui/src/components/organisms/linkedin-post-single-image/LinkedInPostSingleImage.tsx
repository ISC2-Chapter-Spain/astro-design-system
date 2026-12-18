import { Stack } from "../../particles/stack";
import {
  type LinkedInPostSingleImageProps,
  linkedInPostSingleImageCanvasVariants,
  linkedInPostSingleImageVariants,
} from "./types";

/**
 * Renders a single-image LinkedIn post on its own square canvas.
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
      <div
        id={id}
        data-slot="linked-in-post-shell"
        className={linkedInPostSingleImageCanvasVariants()}
      >
        <div
          data-slot="linked-in-post-shell-media"
          className="absolute inset-0"
        >
          <img
            data-slot="linked-in-post-single-image-media"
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
        </div>
      </div>
    </article>
  );
}
