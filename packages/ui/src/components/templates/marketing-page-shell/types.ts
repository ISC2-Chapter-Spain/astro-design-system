import type { ReactNode } from "react";

const marketingPageShellClass = [
  "flex",
  "min-h-screen",
  "w-full",
  "flex-col",
  "bg-background",
] as const;

export type MarketingPageShellProps = {
  /** Id of the root. Omitted when the caller does not need one. */
  id?: string;
  /** Id of the main landmark, so a skip link can target it. */
  mainId?: string;
  /** Banner region. The caller supplies the header organism. */
  header?: ReactNode;
  /** Body region. The caller supplies the page sections. */
  main?: ReactNode;
  /** Closing region. The caller supplies the footer organism. */
  footer?: ReactNode;
  className?: string;
};

/** Class string for the marketing page frame. */
export function marketingPageShellVariants({
  className,
}: Pick<MarketingPageShellProps, "className"> = {}): string {
  return [...marketingPageShellClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
