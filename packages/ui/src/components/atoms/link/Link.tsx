import { Slot } from "@radix-ui/react-slot";
import { type LinkProps, linkVariants } from "./types";

/**
 * Navigates to a URL.
 * The element is an anchor, not a button. `asChild` uses Radix Slot so a router link keeps its role.
 * The underline is on by default. `underline={false}` is for whole-card, navigation and footer
 * links that stay identifiable without color through their layout, a shaped surface or an icon;
 * a link inside running prose keeps the underline. shadcn has no Link export.
 */
export function Link({
  variant,
  asChild = false,
  underline = true,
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
      className={linkVariants({ variant, underline, className })}
    />
  );
}
