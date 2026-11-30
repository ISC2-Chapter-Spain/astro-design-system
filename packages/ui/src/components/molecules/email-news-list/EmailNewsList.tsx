import {
  type EmailNewsListProps,
  emailNewsListBulletStyle,
  emailNewsListItemStyle,
  emailNewsListLinkStyle,
  emailNewsListTitleStyle,
} from "./types";

/**
 * Renders a table-safe newsletter news list with bulleted links.
 * Colors come from the email token subset. The list does not send mail.
 */
export function EmailNewsList({ id, title, items }: EmailNewsListProps) {
  return (
    <table
      id={id}
      data-slot="email-news-list"
      role="presentation"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      border={0}
    >
      <tbody>
        {title ? (
          <tr>
            <td style={emailNewsListTitleStyle()}>{title}</td>
          </tr>
        ) : null}
        {items.map((item, index) => (
          <tr key={`${item.href}-${index}`}>
            <td style={emailNewsListItemStyle()}>
              <table
                role="presentation"
                cellPadding={0}
                cellSpacing={0}
                border={0}
              >
                <tbody>
                  <tr>
                    <td style={emailNewsListBulletStyle()}>•</td>
                    <td>
                      <a href={item.href} style={emailNewsListLinkStyle()}>
                        {item.label}
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
