import type { ComponentPropsWithoutRef } from "react";

const inputBaseClass = [
  "flex",
  "h-9",
  "w-full",
  "min-w-0",
  "rounded-md",
  "border",
  "border-input",
  "bg-transparent",
  "px-3",
  "py-1",
  "text-sm",
  "text-foreground",
  "transition-colors",
  "outline-none",
  "file:inline-flex",
  "file:h-7",
  "file:border-0",
  "file:bg-transparent",
  "file:text-sm",
  "file:font-medium",
  "file:text-foreground",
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

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "style"> & {
  className?: string;
};

/**
 * Class string for a text field. The call shape matches shadcn `input` classes.
 * shadcn Input has no variant enum.
 */
export function inputVariants({
  className,
}: Pick<InputProps, "className"> = {}): string {
  return [...inputBaseClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
