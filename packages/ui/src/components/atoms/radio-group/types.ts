const radioGroupClass = ["grid", "gap-2"] as const;

const radioGroupItemClass = [
  "aspect-square",
  "h-4",
  "w-4",
  "rounded-full",
  "border",
  "border-primary",
  "text-primary",
  "shadow",
  "focus:outline-none",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
] as const;

const radioGroupIndicatorClass = [
  "flex",
  "items-center",
  "justify-center",
] as const;

export type RadioGroupClassProps = {
  className?: string;
};

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the radio group. */
export function radioGroupVariants({
  className,
}: RadioGroupClassProps = {}): string {
  return join(radioGroupClass, className);
}

/**
 * Class string for a radio.
 * The border and the mark use the primary token. The focus ring uses the ring token.
 */
export function radioGroupItemVariants({
  className,
}: RadioGroupClassProps = {}): string {
  return join(radioGroupItemClass, className);
}

/** Class string for the checked mark. */
export function radioGroupIndicatorVariants({
  className,
}: RadioGroupClassProps = {}): string {
  return join(radioGroupIndicatorClass, className);
}
