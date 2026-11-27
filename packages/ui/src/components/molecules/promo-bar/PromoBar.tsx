import { Button } from "../../atoms/button";
import { Link } from "../../atoms/link";
import { Stack } from "../../particles/stack";
import { type PromoBarProps, promoBarVariants } from "./types";

/**
 * Shows one registration notice at the top of a chapter page.
 * The message, the detail link, and the register action come from the caller.
 */
export function PromoBar({
  label,
  message,
  linkLabel,
  href,
  actionLabel,
  onAction,
  className,
}: PromoBarProps) {
  return (
    <Stack
      direction="row"
      gap={4}
      role="region"
      aria-label={label}
      data-slot="promo-bar"
      className={promoBarVariants({ className })}
    >
      <p className="min-w-0 flex-1">{message}</p>
      <Stack direction="row" gap={2} className="items-center">
        <Link href={href}>{linkLabel}</Link>
        <Button type="button" onClick={onAction}>
          {actionLabel}
        </Button>
      </Stack>
    </Stack>
  );
}
