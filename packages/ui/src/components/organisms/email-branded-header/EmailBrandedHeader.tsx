import {
  type EmailBrandedHeaderProps,
  emailBrandedHeaderCellStyle,
  emailBrandedHeaderLinkStyle,
  emailBrandedHeaderLogoStyle,
  emailBrandedHeaderPrimary,
  emailBrandedHeaderTitleStyle,
} from "./types";

/**
 * Renders a table-safe newsletter masthead with a logo slot.
 * The fill and title color come from the email token subset. The header does not send mail.
 */
export function EmailBrandedHeader({
  id,
  homeHref,
  logoSrc,
  logoAlt,
  title,
}: EmailBrandedHeaderProps) {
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
                  <td>
                    <a href={homeHref} style={emailBrandedHeaderLinkStyle()}>
                      <img
                        src={logoSrc}
                        alt={logoAlt}
                        style={emailBrandedHeaderLogoStyle()}
                      />
                    </a>
                  </td>
                </tr>
                {title ? (
                  <tr>
                    <td style={emailBrandedHeaderTitleStyle()}>{title}</td>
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
