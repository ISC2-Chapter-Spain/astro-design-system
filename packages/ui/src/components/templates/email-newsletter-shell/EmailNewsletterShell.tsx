import {
  type EmailNewsletterShellProps,
  emailNewsletterShellVariants,
} from "./types";

/**
 * Frames a newsletter as header, main, and footer table rows.
 * The caller supplies every region. The shell does not send the message.
 */
export function EmailNewsletterShell({
  id,
  mainId,
  header,
  main,
  footer,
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
                {header != null ? (
                  <tr>
                    <td data-slot="email-newsletter-shell-header">{header}</td>
                  </tr>
                ) : null}
                <tr>
                  <td id={mainId} data-slot="email-newsletter-shell-main">
                    {main}
                  </td>
                </tr>
                {footer != null ? (
                  <tr>
                    <td data-slot="email-newsletter-shell-footer">{footer}</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
