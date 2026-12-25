import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import {
  type EmailBrandedHeaderProps,
  emailBrandedHeaderCellStyle,
  emailBrandedHeaderHomeHref,
  emailBrandedHeaderLinkStyle,
  emailBrandedHeaderLogoCellStyle,
  emailBrandedHeaderLogoStyle,
  emailBrandedHeaderPrimary,
  emailBrandedHeaderTitleSideWidth,
  emailBrandedHeaderTitleStyle,
} from "./types";

/**
 * Renders the newsletter masthead only: a table-safe full-width band with the
 * logo near the left edge and an optional centered title.
 * Not the brand header of every outgoing message; transactional notifications,
 * form receipts, account mail, and one-off announcements do not use it.
 * The fill and title color come from the email token subset. The header does not send mail.
 */
export function EmailBrandedHeader({ id, title }: EmailBrandedHeaderProps) {
  return (
    <table
      id={id}
      data-slot="email-branded-header"
      role="presentation"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      border={0}
    >
      <tbody>
        <tr>
          <td
            bgcolor={emailBrandedHeaderPrimary}
            style={emailBrandedHeaderCellStyle()}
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
                  <td align="center" style={emailBrandedHeaderLogoCellStyle()}>
                    <a
                      href={emailBrandedHeaderHomeHref}
                      style={emailBrandedHeaderLinkStyle()}
                    >
                      <img
                        src={chapterSpainLockupOnDarkLogoSrc}
                        alt={chapterSpainLogoAlt}
                        style={emailBrandedHeaderLogoStyle()}
                      />
                    </a>
                  </td>
                </tr>
                {title ? (
                  <tr>
                    <td width={emailBrandedHeaderTitleSideWidth} />
                    <td align="center" style={emailBrandedHeaderTitleStyle()}>
                      {title}
                    </td>
                    <td width={emailBrandedHeaderTitleSideWidth} />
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
