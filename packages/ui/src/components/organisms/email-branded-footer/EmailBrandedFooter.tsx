import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import {
  type EmailBrandedFooterProps,
  emailBrandedFooterCellStyle,
  emailBrandedFooterHomeHref,
  emailBrandedFooterLegalStyle,
  emailBrandedFooterLinkRowStyle,
  emailBrandedFooterLinkStyle,
  emailBrandedFooterLogoLinkStyle,
  emailBrandedFooterLogoStyle,
  emailBrandedFooterMuted,
} from "./types";

/**
 * Renders a table-safe newsletter footer with the fixed chapter logo, the
 * required legal line, and the optional unsubscribe and web version rows.
 * Colors come from the email token subset. The footer does not send mail.
 */
export function EmailBrandedFooter({
  id,
  legal,
  unsubscribeHref,
  unsubscribeLabel,
  webVersionHref,
  webVersionLabel,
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
                      href={emailBrandedFooterHomeHref}
                      style={emailBrandedFooterLogoLinkStyle()}
                    >
                      <img
                        src={chapterSpainLockupLogoSrc}
                        alt={chapterSpainLogoAlt}
                        style={emailBrandedFooterLogoStyle()}
                      />
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style={emailBrandedFooterLegalStyle()}>{legal}</td>
                </tr>
                {unsubscribeHref && unsubscribeLabel ? (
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
                ) : null}
                {webVersionHref && webVersionLabel ? (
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
                ) : null}
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
