import { Slot } from "@radix-ui/react-slot";
import { type LinkProps, linkVariants } from "./types";

/**
 * Navigates to a URL.
 * The element is an anchor, not a button. `asChild` uses Radix Slot so a router link keeps its role.
 * The underline stays on. shadcn has no Link export; Button `variant="link"` remains the quiet button.
 */
export function Link({
  variant,
  asChild = false,
  className,
  target,
  rel,
  ...rest
}: LinkProps) {
  const Comp = asChild ? Slot : "a";
  const safeRel =
    target === "_blank" && rel === undefined ? "noopener noreferrer" : rel;
  return (
    <Comp
      {...rest}
      {...(target !== undefined ? { target } : {})}
      {...(safeRel !== undefined ? { rel: safeRel } : {})}
      data-slot="link"
      className={linkVariants({ variant, className })}
    />
  );
}
