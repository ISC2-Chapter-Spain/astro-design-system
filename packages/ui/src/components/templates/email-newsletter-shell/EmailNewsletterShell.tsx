import { EmailBrandedFooter } from "../../organisms/email-branded-footer";
import { EmailBrandedHeader } from "../../organisms/email-branded-header";
import {
  type EmailNewsletterShellProps,
  emailNewsletterShellVariants,
} from "./types";

/**
 * Frames a newsletter as masthead, main, and footer table rows.
 * The shell renders the two email brand components in the outer rows and the
 * caller supplies the body. The shell does not send the message.
 */
export function EmailNewsletterShell({
  id,
  mainId,
  title,
  main,
  legal,
  unsubscribeHref,
  unsubscribeLabel,
  webVersionHref,
  webVersionLabel,
  className,
}: EmailNewsletterShellProps) {
  return (
    <table
      id={id}
      data-slot="email-newsletter-shell"
      role="presentation"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      className={emailNewsletterShellVariants({ className })}
    >
      <tbody>
        <tr>
          <td align="center">
            <table
              role="presentation"
              width="100%"
              cellPadding={0}
              cellSpacing={0}
              className="w-full max-w-xl border-collapse"
            >
              <tbody>
                <tr>
                  <td data-slot="email-newsletter-shell-header">
                    <EmailBrandedHeader title={title} />
                  </td>
                </tr>
                <tr>
                  <td id={mainId} data-slot="email-newsletter-shell-main">
                    {main}
                  </td>
                </tr>
                <tr>
                  <td data-slot="email-newsletter-shell-footer">
                    <EmailBrandedFooter
                      legal={legal}
                      unsubscribeHref={unsubscribeHref}
                      unsubscribeLabel={unsubscribeLabel}
                      webVersionHref={webVersionHref}
                      webVersionLabel={webVersionLabel}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
