import { useId } from "react";
import { Button } from "../../atoms/button";
import { Stack } from "../../particles/stack";
import { type HomeBannerProps, homeBannerVariants } from "./types";

type BannerActionProps = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "default" | "outline";
};

function BannerAction({ label, href, onClick, variant }: BannerActionProps) {
  if (href) {
    return (
      <Button asChild variant={variant}>
        <a href={href} onClick={onClick}>
          {label}
        </a>
      </Button>
    );
  }
  return (
    <Button type="button" variant={variant} onClick={onClick}>
      {label}
    </Button>
  );
}

/**
 * Shows the chapter homepage hero with its media column and actions.
 * Every string and the image source come from the caller.
 * The banner stays one slide: it does not rotate, autoplay, or submit a form.
 */
export function HomeBanner({
  id,
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  actionLabel,
  actionHref,
  onAction,
  secondaryLabel,
  secondaryHref,
  onSecondary,
  className,
}: HomeBannerProps) {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  return (
    <section
      data-slot="home-banner"
      aria-labelledby={titleId}
      className={homeBannerVariants({ className })}
    >
      {imageSrc ? (
        <div
          data-slot="home-banner-media"
          className="relative aspect-square w-full overflow-hidden sm:aspect-auto sm:h-full sm:w-3/12 sm:shrink-0 sm:self-stretch md:aspect-3/4 md:w-auto"
        >
          <img
            data-slot="home-banner-image"
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ) : null}
      <div
        data-slot="home-banner-content"
        className="z-10 min-w-0 flex-1 overflow-hidden px-5 pt-8 pb-24 sm:px-16 sm:py-0 md:px-32 xl:px-44"
      >
        {eyebrow ? (
          <p
            data-slot="home-banner-eyebrow"
            className="mb-1 text-xs font-semibold tracking-wide text-foreground uppercase"
          >
            {eyebrow}
          </p>
        ) : null}
        <Stack gap={5} className="xl:gap-8">
          <h1
            id={titleId}
            data-slot="home-banner-title"
            className="line-clamp-2 text-3xl leading-tight font-bold tracking-tight break-words text-foreground sm:text-4xl xl:leading-none"
          >
            {title}
          </h1>
          <p
            data-slot="home-banner-description"
            className="line-clamp-4 text-base leading-normal text-foreground"
          >
            {description}
          </p>
          <div
            data-slot="home-banner-actions"
            className="flex flex-wrap items-start gap-6"
          >
            <BannerAction
              label={actionLabel}
              href={actionHref}
              onClick={onAction}
            />
            {secondaryLabel ? (
              <BannerAction
                label={secondaryLabel}
                href={secondaryHref}
                onClick={onSecondary}
                variant="outline"
              />
            ) : null}
          </div>
        </Stack>
      </div>
    </section>
  );
}
