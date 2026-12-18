import type { ComponentPropsWithoutRef } from "react";

/** Text-link colors. The underline is the default cue, so the link is not identified by color alone. */
export const linkVariantNames = ["default", "muted", "foreground"] as const;

export type LinkVariant = (typeof linkVariantNames)[number];

const linkBaseClass = [
  "inline",
  "rounded-sm",
  "underline-offset-4",
  "transition-colors",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
] as const;

const linkVariantClass: Record<LinkVariant, readonly string[]> = {
  default: ["text-primary"],
  muted: ["text-muted-foreground"],
  foreground: ["text-foreground"],
};

export type LinkProps = Omit<ComponentPropsWithoutRef<"a">, "style"> & {
  /** Text color. Defaults to the primary token. */
  variant?: LinkVariant;
  /** Render the child element instead of an anchor. The child keeps its own role. */
  asChild?: boolean;
  /**
   * Underline the link. Defaults to true so the link is not identified by color
   * alone. Turn it off only for whole-card, navigation or footer links that
   * stay identifiable without color: the card or row layout, a shaped surface
   * or an icon. Links inside running prose keep the underline.
   */
  underline?: boolean;
  className?: string;
};

/**
 * Target and rel of a link that opens in a new browsing context. The pair is
 * the one `Link` applies when the caller passes `target="_blank"`.
 */
export function externalLinkAttributes(external?: boolean): {
  target?: string;
  rel?: string;
} {
  return external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/**
 * Class string for a link.
 * Rejects a variant outside the set.
 */
export function linkVariants({
  variant = "default",
  underline = true,
  className,
}: Pick<LinkProps, "variant" | "underline" | "className">): string {
  const variantClass = linkVariantClass[variant];
  if (!variantClass) {
    throw new Error(`Link variant ${variant} is not supported.`);
  }
  return [
    ...linkBaseClass,
    ...variantClass,
    ...(underline ? ["underline"] : []),
    className,
  ]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
