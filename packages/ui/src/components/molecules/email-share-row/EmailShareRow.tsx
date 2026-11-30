import { EmailButton } from "../../atoms/email-button";
import {
  type EmailShareRowProps,
  emailShareRowCellStyle,
  emailShareRowTitleStyle,
} from "./types";

/**
 * Renders a table-safe newsletter share row of generic share URL buttons.
 * Colors come from the email token subset. The row composes EmailButton and does not send mail.
 */
export function EmailShareRow({ id, title, items }: EmailShareRowProps) {
  return (
    <table
      id={id}
      data-slot="email-share-row"
      role="presentation"
      cellPadding={0}
      cellSpacing={0}
      border={0}
    >
      <tbody>
        {title ? (
          <tr>
            <td
              colSpan={Math.max(items.length, 1)}
              style={emailShareRowTitleStyle()}
            >
              {title}
            </td>
          </tr>
        ) : null}
        <tr>
          {items.map((item, index) => (
            <td
              key={`${item.href}-${index}`}
              style={emailShareRowCellStyle({ first: index === 0 })}
            >
              <EmailButton href={item.href}>{item.label}</EmailButton>
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}
