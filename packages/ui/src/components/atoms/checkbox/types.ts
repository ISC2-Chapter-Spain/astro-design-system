import type { Root } from "@radix-ui/react-checkbox";
import type { ComponentPropsWithoutRef } from "react";

const checkboxClass = [
  "peer",
  "size-4",
  "shrink-0",
  "rounded-sm",
  "border",
  "border-input",
  "shadow",
  "outline-none",
  "transition-shadow",
  "focus-visible:border-ring",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
  "aria-invalid:border-destructive",
  "aria-invalid:ring-destructive",
  "data-[state=checked]:border-primary",
  "data-[state=checked]:bg-primary",
  "data-[state=checked]:text-primary-foreground",
] as const;

const checkboxIndicatorClass = [
  "grid",
  "place-content-center",
  "text-current",
] as const;

export type CheckboxProps = Omit<
  ComponentPropsWithoutRef<typeof Root>,
  "style"
> & {
  className?: string;
};

/**
 * Class string for a checkbox.
 * The border uses the input token. The checked fill uses the primary token.
 * The focus ring is `ring-2` because a raw pixel length is not a token.
 */
export function checkboxVariants({
  className,
}: Pick<CheckboxProps, "className"> = {}): string {
  return [...checkboxClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the checked mark. */
export function checkboxIndicatorVariants({
  className,
}: Pick<CheckboxProps, "className"> = {}): string {
  return [...checkboxIndicatorClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
