export type PromoBarProps = {
  /** Accessible name for the strip. The caller supplies the language. */
  label: string;
  /** Promotional sentence. The caller supplies the language. */
  message: string;
  /** Text of the detail link. The caller supplies the language. */
  linkLabel: string;
  /** Destination of the detail link. */
  href: string;
  /** Text of the register action. The caller supplies the language. */
  actionLabel: string;
  /** Called when the register action is clicked. */
  onAction?: () => void;
  className?: string;
};

const promoBarClass = [
  "w-full",
  "items-center",
  "border-b",
  "border-border",
  "bg-secondary",
  "px-4",
  "py-2",
  "text-sm",
  "text-secondary-foreground",
] as const;

/** Class string for the registration strip. */
export function promoBarVariants({
  className,
}: Pick<PromoBarProps, "className"> = {}): string {
  return [...promoBarClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
