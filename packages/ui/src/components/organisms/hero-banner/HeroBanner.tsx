import { useId } from "react";
import { Button } from "../../atoms/button";
import { Stack } from "../../particles/stack";
import { type HeroBannerProps, heroBannerVariants } from "./types";

/**
 * Shows the chapter homepage introduction and its actions.
 * The title, the supporting text, and each action come from the caller.
 * The banner does not rotate slides or submit a form.
 */
export function HeroBanner({
  id,
  title,
  description,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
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
      <Stack gap={4}>
        <h1
          id={titleId}
          className="text-2xl font-semibold text-secondary-foreground"
        >
          {title}
        </h1>
        <p className="text-sm text-secondary-foreground">{description}</p>
        <Stack direction="row" gap={2} className="flex-wrap">
          <Button type="button" onClick={onAction}>
            {actionLabel}
          </Button>
          {secondaryLabel ? (
            <Button type="button" variant="outline" onClick={onSecondary}>
              {secondaryLabel}
            </Button>
          ) : null}
        </Stack>
      </Stack>
    </section>
  );
}
