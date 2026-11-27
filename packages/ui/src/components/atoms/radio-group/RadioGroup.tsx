import { Indicator, Item, Root } from "@radix-ui/react-radio-group";
import type { ComponentPropsWithoutRef } from "react";
import {
  radioGroupIndicatorVariants,
  radioGroupItemVariants,
  radioGroupVariants,
} from "./types";

/**
 * Chooses one value from a list.
 * The parts match the shadcn radio group. The border and the mark use the primary token.
 * The mark is inline, so the group does not take an icon package.
 */
export function RadioGroup({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Root>, "style">) {
  return (
    <Root
      {...rest}
      data-slot="radio-group"
      className={radioGroupVariants({ className })}
    />
  );
}

function RadioMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-3.5 w-3.5 fill-primary"
    >
      <circle cx="12" cy="12" r="6" />
    </svg>
  );
}

export function RadioGroupItem({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Item>, "style">) {
  return (
    <Item
      {...rest}
      data-slot="radio-group-item"
      className={radioGroupItemVariants({ className })}
    >
      <Indicator
        data-slot="radio-group-indicator"
        className={radioGroupIndicatorVariants()}
      >
        <RadioMark />
      </Indicator>
    </Item>
  );
}
