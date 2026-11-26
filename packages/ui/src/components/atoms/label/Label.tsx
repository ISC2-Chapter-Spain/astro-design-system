import { Root } from "@radix-ui/react-label";
import { type LabelProps, labelVariants } from "./types";

/**
 * Names a control.
 * The public props match the shadcn label: a native label, including `htmlFor`.
 * Text uses the foreground token. The label is not in the tab order.
 */
export function Label({ className, ...rest }: LabelProps) {
  return (
    <Root
      {...rest}
      data-slot="label"
      className={labelVariants({ className })}
    />
  );
}
