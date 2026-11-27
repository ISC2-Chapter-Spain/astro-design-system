import { Indicator, Root } from "@radix-ui/react-checkbox";
import {
  type CheckboxProps,
  checkboxIndicatorVariants,
  checkboxVariants,
} from "./types";

/**
 * Chooses a boolean value.
 * The public props match the shadcn checkbox: native checkbox props, including `checked`.
 * The border uses the input token. The checked fill uses the primary token.
 * The mark is inline, so the control does not take an icon package.
 */
export function Checkbox({ className, ...rest }: CheckboxProps) {
  return (
    <Root
      {...rest}
      data-slot="checkbox"
      className={checkboxVariants({ className })}
    >
      <Indicator
        data-slot="checkbox-indicator"
        className={checkboxIndicatorVariants()}
      >
        <CheckMark />
      </Indicator>
    </Root>
  );
}

function CheckMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5">
      <path
        d="M20 6 9 17l-5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
