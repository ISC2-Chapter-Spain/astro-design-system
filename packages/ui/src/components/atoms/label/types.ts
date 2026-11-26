import type { ComponentPropsWithoutRef } from "react";

const labelBaseClass = [
  "flex",
  "items-center",
  "gap-2",
  "text-sm",
  "leading-none",
  "font-medium",
  "text-foreground",
  "select-none",
  "group-data-[disabled=true]:pointer-events-none",
  "group-data-[disabled=true]:opacity-50",
  "peer-disabled:cursor-not-allowed",
  "peer-disabled:opacity-50",
] as const;

export type LabelProps = Omit<ComponentPropsWithoutRef<"label">, "style"> & {
  className?: string;
};

/**
 * Class string for a label. The call shape matches shadcn `Label`.
 * shadcn Label has no variant enum.
 */
export function labelVariants({
  className,
}: Pick<LabelProps, "className"> = {}): string {
  return [...labelBaseClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
