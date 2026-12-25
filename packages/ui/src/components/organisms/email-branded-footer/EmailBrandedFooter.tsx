import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import {
  type EmailBrandedFooterProps,
  emailBrandedFooterBand,
  emailBrandedFooterCellStyle,
  emailBrandedFooterHomeHref,
  emailBrandedFooterLegalStyle,
  emailBrandedFooterLinkRowStyle,
  emailBrandedFooterLinkStyle,
  emailBrandedFooterLogoLinkStyle,
  emailBrandedFooterLogoStyle,
} from "./types";

/**
 * Renders a table-safe newsletter footer with the fixed chapter logo on its
 * on-dark lockup, the required legal line, and the optional unsubscribe and web
 * version rows. Colors come from the email token subset: the dark band is
 * foreground and the text is background. The footer does not send mail.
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
            bgcolor={emailBrandedFooterBand}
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
                        src={chapterSpainLockupOnDarkLogoSrc}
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
