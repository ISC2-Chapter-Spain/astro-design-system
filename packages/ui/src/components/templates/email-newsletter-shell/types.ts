import type { ReactNode } from "react";
import type {
  EmailBrandedFooterProps,
  EmailBrandedFooterUnsubscribePair,
  EmailBrandedFooterWebVersionPair,
} from "../../organisms/email-branded-footer/types";
import type { EmailBrandedHeaderProps } from "../../organisms/email-branded-header";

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
  /** Masthead title. Omitted when the newsletter needs no title row. */
  title?: EmailBrandedHeaderProps["title"];
  /** Story region. The caller supplies the newsletter body. */
  main?: ReactNode;
  className?: string;
  /** Required legal line the footer renders under the logo. */
  legal: EmailBrandedFooterProps["legal"];
} & EmailBrandedFooterUnsubscribePair &
  EmailBrandedFooterWebVersionPair;

/** Class string for the email newsletter frame. */
export function emailNewsletterShellVariants({
  className,
}: Pick<EmailNewsletterShellProps, "className"> = {}): string {
  return [...emailNewsletterShellClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
