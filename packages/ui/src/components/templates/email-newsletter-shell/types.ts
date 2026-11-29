import type { ReactNode } from "react";

const emailNewsletterShellClass = [
  "w-full",
  "border-collapse",
  "bg-background",
  "font-sans",
] as const;

export type EmailNewsletterShellProps = {
  /** Id of the root table. Omitted when the caller does not need one. */
  id?: string;
  /** Id of the body cell, so a skip link can target it. */
  mainId?: string;
  /** Masthead region. The caller supplies the email header. */
  header?: ReactNode;
  /** Story region. The caller supplies the newsletter body. */
  main?: ReactNode;
  /** Closing region. The caller supplies the email footer. */
  footer?: ReactNode;
  className?: string;
};

/** Class string for the email newsletter frame. */
export function emailNewsletterShellVariants({
  className,
}: Pick<EmailNewsletterShellProps, "className"> = {}): string {
  return [...emailNewsletterShellClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
