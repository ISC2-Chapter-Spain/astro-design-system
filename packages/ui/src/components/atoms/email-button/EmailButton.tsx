import {
  type EmailButtonProps,
  emailButtonCellStyle,
  emailButtonLinkStyle,
  emailButtonPrimary,
} from "./types";

/**
 * Renders a table-safe newsletter call to action.
 * The fill and text come from the email token subset. The control does not send mail.
 */
export function EmailButton({
  href,
  children,
  id,
  target,
  rel,
  ...rest
}: EmailButtonProps) {
  const safeRel =
    target === "_blank" && rel === undefined ? "noopener noreferrer" : rel;
  return (
    <table
      id={id}
      data-slot="email-button"
      role="presentation"
      cellPadding={0}
      cellSpacing={0}
      border={0}
    >
      <tbody>
        <tr>
          <td bgcolor={emailButtonPrimary} style={emailButtonCellStyle()}>
            <a
              {...rest}
              href={href}
              {...(target !== undefined ? { target } : {})}
              {...(safeRel !== undefined ? { rel: safeRel } : {})}
              style={emailButtonLinkStyle()}
            >
              {children}
            </a>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
