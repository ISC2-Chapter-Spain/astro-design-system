import type { ComponentPropsWithoutRef } from "react";

/** shadcn badge variants plus the house brand-dark fill. Colors are semantic tokens, except brand-dark which uses the existing brand ramp step 700 for AA contrast on white. */
export const badgeVariantNames = [
  "default",
  "secondary",
  "destructive",
  "outline",
  "ghost",
  "link",
  "brand-dark",
] as const;

export type BadgeVariant = (typeof badgeVariantNames)[number];

const badgeBaseClass = [
  "inline-flex",
  "w-fit",
  "shrink-0",
  "items-center",
  "justify-center",
  "gap-1",
  "overflow-hidden",
  "rounded-full",
  "border",
  "px-2",
  "py-0.5",
  "text-xs",
  "font-medium",
  "whitespace-nowrap",
  "transition-colors",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
] as const;

const badgeVariantClass: Record<BadgeVariant, readonly string[]> = {
  default: [
    "border-transparent",
    "bg-primary",
    "text-primary-foreground",
    "[a&]:hover:bg-primary/90",
  ],
  secondary: [
    "border-transparent",
    "bg-secondary",
    "text-secondary-foreground",
    "[a&]:hover:bg-secondary/90",
  ],
  destructive: [
    "border-transparent",
    "bg-destructive",
    "text-white",
    "[a&]:hover:bg-destructive/90",
  ],
  outline: [
    "border-border",
    "text-foreground",
    "[a&]:hover:bg-accent",
    "[a&]:hover:text-accent-foreground",
  ],
  ghost: [
    "border-transparent",
    "text-foreground",
    "[a&]:hover:bg-accent",
    "[a&]:hover:text-accent-foreground",
  ],
  link: [
    "border-transparent",
    "text-primary",
    "underline-offset-4",
    "[a&]:hover:underline",
  ],
  "brand-dark": [
    "border-transparent",
    "bg-[color:var(--primitive-color-brand-700)]",
    "text-white",
    "[a&]:hover:bg-[color:var(--primitive-color-brand-800)]",
  ],
};

export type BadgeProps = Omit<ComponentPropsWithoutRef<"span">, "style"> & {
  /** Visual style. Defaults to the primary fill. */
  variant?: BadgeVariant;
  /** Render the child element instead of a span. The child keeps its own role. */
  asChild?: boolean;
  className?: string;
};

/**
 * Class string for a badge. The call shape matches shadcn `badgeVariants`.
 * Rejects a variant outside the set.
 */
export function badgeVariants({
  variant = "default",
  className,
}: Pick<BadgeProps, "variant" | "className">): string {
  const variantClass = badgeVariantClass[variant];
  if (!variantClass) {
    throw new Error(`Badge variant ${variant} is not supported.`);
  }
  return [...badgeBaseClass, ...variantClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
