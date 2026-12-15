import { Slot } from "@radix-ui/react-slot";
import { type BadgeProps, badgeVariants } from "./types";

/**
 * Labels a short status.
 * The public props match the shadcn badge: `variant` and `asChild`. `brand-dark` is the house dark brand fill.
 * A plain badge is a span, so it is not in the tab order. A link child keeps the link role.
 */
export function Badge({
  variant = "default",
  asChild = false,
  className,
  ...rest
}: BadgeProps) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      {...rest}
      data-slot="badge"
      data-variant={variant}
      className={badgeVariants({ variant, className })}
    />
  );
}
