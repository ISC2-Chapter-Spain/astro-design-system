import { type TextareaProps, textareaVariants } from "./types";

/**
 * Collects a multiline value.
 * The public props match the shadcn textarea: native textarea props, including `rows`.
 * The border uses the input token. The focus ring uses the ring token.
 */
export function Textarea({ className, ...rest }: TextareaProps) {
  return (
    <textarea
      {...rest}
      data-slot="textarea"
      className={textareaVariants({ className })}
    />
  );
}
