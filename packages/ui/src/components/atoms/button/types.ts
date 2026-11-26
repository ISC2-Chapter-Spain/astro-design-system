import type { ComponentPropsWithoutRef } from "react";

/** shadcn button variants. Colors are semantic tokens, not a certification palette. */
export const buttonVariantNames = [
  "default",
  "destructive",
  "outline",
  "secondary",
  "ghost",
  "link",
] as const;

export type ButtonVariant = (typeof buttonVariantNames)[number];

/** shadcn button sizes. `xs` and the extra icon steps are not in this set. */
export const buttonSizeNames = ["default", "sm", "lg", "icon"] as const;

export type ButtonSize = (typeof buttonSizeNames)[number];

const buttonBaseClass = [
  "inline-flex",
  "items-center",
  "justify-center",
  "gap-2",
  "whitespace-nowrap",
  "rounded-md",
  "text-sm",
  "font-medium",
  "transition-colors",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:pointer-events-none",
  "disabled:opacity-50",
] as const;

const buttonVariantClass: Record<ButtonVariant, readonly string[]> = {
  default: ["bg-primary", "text-primary-foreground", "hover:bg-primary/90"],
  destructive: ["bg-destructive", "text-white", "hover:bg-destructive/90"],
  outline: [
    "border",
    "border-border",
    "bg-background",
    "text-foreground",
    "hover:bg-accent",
    "hover:text-accent-foreground",
  ],
  secondary: [
    "bg-secondary",
    "text-secondary-foreground",
    "hover:bg-secondary/80",
  ],
  ghost: ["text-foreground", "hover:bg-accent", "hover:text-accent-foreground"],
  link: ["text-primary", "underline-offset-4", "hover:underline"],
};

const buttonSizeClass: Record<ButtonSize, readonly string[]> = {
  default: ["h-9", "px-4", "py-2"],
  sm: ["h-8", "px-3", "text-xs"],
  lg: ["h-10", "px-8"],
  icon: ["h-9", "w-9"],
};

export type ButtonProps = Omit<ComponentPropsWithoutRef<"button">, "style"> & {
  /** Visual style. Defaults to the primary fill. */
  variant?: ButtonVariant;
  /** Control footprint. Defaults to the standard height. */
  size?: ButtonSize;
  /** Render the child element instead of a button. The child keeps its own role. */
  asChild?: boolean;
  className?: string;
};

/**
 * Class string for a button. The call shape matches shadcn `buttonVariants`.
 * Rejects a variant or size outside the set.
 */
export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: Pick<ButtonProps, "variant" | "size" | "className">): string {
  const variantClass = buttonVariantClass[variant];
  if (!variantClass) {
    throw new Error(`Button variant ${variant} is not supported.`);
  }
  const sizeClass = buttonSizeClass[size];
  if (!sizeClass) {
    throw new Error(`Button size ${size} is not supported.`);
  }
  return [...buttonBaseClass, ...variantClass, ...sizeClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
