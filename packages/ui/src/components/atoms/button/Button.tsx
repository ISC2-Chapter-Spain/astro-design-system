import { Slot } from "@radix-ui/react-slot";
import { type ButtonProps, buttonVariants } from "./types";

/**
 * Triggers an action.
 * The public props match the shadcn button: `variant`, `size`, and `asChild`.
 * Fills and text use semantic tokens. Destructive text is white because that pair is the one that clears 4.5:1.
 */
export function Button({
  variant,
  size,
  asChild = false,
  className,
  "data-slot": slot,
  ...rest
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      {...rest}
      data-slot={slot ?? "button"}
      className={buttonVariants({ variant, size, className })}
    />
  );
}
