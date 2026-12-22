import { type InputProps, inputVariants } from "./types";

/**
 * Collects a single value.
 * The public props match the shadcn input: native input props, including `type`.
 * The border uses the input token. The focus ring uses the ring token.
 */
export function Input({
  className,
  type,
  "data-slot": slot,
  ...rest
}: InputProps) {
  return (
    <input
      {...rest}
      type={type}
      data-slot={slot ?? "input"}
      className={inputVariants({ className })}
    />
  );
}
