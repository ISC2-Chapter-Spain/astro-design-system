import type { ComponentPropsWithoutRef } from "react";

const textareaBaseClass = [
  "flex",
  "min-h-16",
  "w-full",
  "rounded-md",
  "border",
  "border-input",
  "bg-transparent",
  "px-3",
  "py-2",
  "text-sm",
  "text-foreground",
  "transition-colors",
  "outline-none",
  "placeholder:text-muted-foreground",
  "selection:bg-primary",
  "selection:text-primary-foreground",
  "focus-visible:border-ring",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:pointer-events-none",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
  "aria-invalid:border-destructive",
  "aria-invalid:ring-destructive",
] as const;

export type TextareaProps = Omit<
  ComponentPropsWithoutRef<"textarea">,
  "style"
> & {
  className?: string;
};

/**
 * Class string for a multiline field. The call shape matches shadcn `textarea` classes.
 * shadcn Textarea has no variant enum. The focus ring is `ring-2` because a raw pixel length is not a token.
 */
export function textareaVariants({
  className,
}: Pick<TextareaProps, "className"> = {}): string {
  return [...textareaBaseClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
