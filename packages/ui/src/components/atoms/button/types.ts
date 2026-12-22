import type { ComponentProps } from "react";

/** shadcn button variants. Colors are semantic tokens, not a certification palette. */
export const buttonVariantNames = [
  "default",
  "destructive",
  "outline",
  "secondary",
  "ghost",
  "link",
  "siteHeaderMenuTrigger",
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
  "hover:rounded-full",
  "text-sm",
  "font-medium",
  "transition-[color,background-color,border-color,border-radius,text-decoration-color,fill,stroke]",
  "motion-reduce:transition-none",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:pointer-events-none",
  "disabled:opacity-50",
] as const;

const buttonVariantClass: Record<ButtonVariant, readonly string[]> = {
  default: ["bg-primary", "text-primary-foreground"],
  destructive: ["bg-destructive", "text-white"],
  outline: ["border", "border-border", "bg-background", "text-foreground"],
  secondary: ["bg-secondary", "text-secondary-foreground"],
  ghost: ["text-foreground"],
  /** Text link. It uses the `link` token, a darker green than `primary`, so small link text clears AA on light surfaces. */
  link: ["text-link", "underline-offset-4", "hover:underline"],
  /**
   * Main navigation trigger of the rebuilt header: a full-width text row with a chevron that shows on hover and while open.
   * Hover and active use the `accent` fill and `foreground` text; the focus ring uses the `primary` green instead of `ring`.
   */
  siteHeaderMenuTrigger: [
    "group",
    "w-full",
    "justify-between!",
    "rounded-none!",
    "hover:rounded-none!",
    "text-left",
    "text-foreground",
    "hover:bg-accent",
    "hover:text-foreground",
    "active:bg-accent",
    "focus-visible:ring-primary!",
  ],
};

const buttonSizeClass: Record<ButtonSize, readonly string[]> = {
  default: ["h-9", "px-4", "py-2"],
  sm: ["h-8", "px-3", "text-xs"],
  lg: ["h-10", "px-8"],
  icon: ["h-9", "w-9"],
};

export type ButtonProps = Omit<ComponentProps<"button">, "style"> & {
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
