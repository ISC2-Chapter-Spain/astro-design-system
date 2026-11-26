import { Root } from "@radix-ui/react-separator";
import { type SeparatorProps, separatorVariants } from "./types";

/**
 * Separates content.
 * The public props match the shadcn separator: `orientation` and `decorative`.
 * The rule uses the border token. A decorative separator is removed from the accessibility tree.
 */
export function Separator({
  orientation = "horizontal",
  decorative = true,
  className,
  ...rest
}: SeparatorProps) {
  return (
    <Root
      {...rest}
      data-slot="separator"
      orientation={orientation}
      decorative={decorative}
      className={separatorVariants({ orientation, className })}
    />
  );
}
