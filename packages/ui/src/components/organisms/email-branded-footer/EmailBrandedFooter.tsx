import {
  type EmailBrandedFooterProps,
  emailBrandedFooterCellStyle,
  emailBrandedFooterLegalStyle,
  emailBrandedFooterLinkRowStyle,
  emailBrandedFooterLinkStyle,
  emailBrandedFooterLogoLinkStyle,
  emailBrandedFooterLogoStyle,
  emailBrandedFooterMuted,
} from "./types";

/**
 * Renders a table-safe newsletter footer with logo, unsubscribe, and web version slots.
 * Colors come from the email token subset. The footer does not send mail.
 */
export function EmailBrandedFooter({
  id,
  homeHref,
  logoSrc,
  logoAlt,
  unsubscribeHref,
  unsubscribeLabel,
  webVersionHref,
  webVersionLabel,
  legal,
}: EmailBrandedFooterProps) {
  return (
    <table
      id={id}
      data-slot="email-branded-footer"
      role="presentation"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      border={0}
    >
      <tbody>
        <tr>
          <td
            bgcolor={emailBrandedFooterMuted}
            style={emailBrandedFooterCellStyle()}
          >
            <table
              role="presentation"
              width="100%"
              cellPadding={0}
              cellSpacing={0}
              border={0}
            >
              <tbody>
                <tr>
                  <td>
                    <a
                      href={homeHref}
                      style={emailBrandedFooterLogoLinkStyle()}
                    >
                      <img
                        src={logoSrc}
                        alt={logoAlt}
                        style={emailBrandedFooterLogoStyle()}
                      />
                    </a>
                  </td>
                </tr>
                {legal ? (
                  <tr>
                    <td style={emailBrandedFooterLegalStyle()}>{legal}</td>
                  </tr>
                ) : null}
                <tr>
                  <td style={emailBrandedFooterLinkRowStyle()}>
                    <a
                      href={unsubscribeHref}
                      style={emailBrandedFooterLinkStyle()}
                    >
                      {unsubscribeLabel}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style={emailBrandedFooterLinkRowStyle()}>
                    <a
                      href={webVersionHref}
                      style={emailBrandedFooterLinkStyle()}
                    >
                      {webVersionLabel}
                    </a>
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
