import type { ComponentPropsWithoutRef } from "react";

const cardBaseClass = [
  "rounded-xl",
  "border",
  "border-border",
  "bg-card",
  "text-card-foreground",
  "shadow",
] as const;

const cardHeaderClass = ["flex", "flex-col", "space-y-1.5", "p-6"] as const;

const cardTitleClass = [
  "font-semibold",
  "leading-none",
  "tracking-tight",
] as const;

const cardDescriptionClass = ["text-sm", "text-muted-foreground"] as const;

const cardContentClass = ["p-6", "pt-0"] as const;

const cardFooterClass = ["flex", "items-center", "p-6", "pt-0"] as const;

export type CardProps = Omit<ComponentPropsWithoutRef<"div">, "style"> & {
  className?: string;
};

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/**
 * Class string for the card surface. shadcn Card has no variant enum.
 * The border class is paired with the border token so the line is not the text color.
 */
export function cardVariants({
  className,
}: Pick<CardProps, "className"> = {}): string {
  return join(cardBaseClass, className);
}

/** Class string for the card header. */
export function cardHeaderVariants({
  className,
}: Pick<CardProps, "className"> = {}): string {
  return join(cardHeaderClass, className);
}

/** Class string for the card title. The element stays a div, matching shadcn. */
export function cardTitleVariants({
  className,
}: Pick<CardProps, "className"> = {}): string {
  return join(cardTitleClass, className);
}

/** Class string for the card description. */
export function cardDescriptionVariants({
  className,
}: Pick<CardProps, "className"> = {}): string {
  return join(cardDescriptionClass, className);
}

/** Class string for the card body. Top padding stays off so it does not stack on the header. */
export function cardContentVariants({
  className,
}: Pick<CardProps, "className"> = {}): string {
  return join(cardContentClass, className);
}

/** Class string for the card footer. Top padding stays off so it does not stack on the body. */
export function cardFooterVariants({
  className,
}: Pick<CardProps, "className"> = {}): string {
  return join(cardFooterClass, className);
}
