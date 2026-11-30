import type { CSSProperties } from "react";

/** Text for titles, bullets, and links. Matches emails/subset.json foreground. */
export const emailNewsListForeground = "#0a0a0a";

/** Type stack for the email news list. Matches emails/subset.json font.family. */
export const emailNewsListFontFamily = "Arial, sans-serif";

/** Space between rows and after the title. Matches emails/subset.json spacing.2. */
export const emailNewsListGap = "8px";

/** One linked news destination. Labels come from the caller. */
export type EmailNewsListItem = {
  label: string;
  href: string;
};

export type EmailNewsListProps = {
  /** Id of the root table. Omitted when the caller does not need one. */
  id?: string;
  /** Optional heading above the list. The caller supplies the language. */
  title?: string;
  /** Linked news items. The caller supplies the language. */
  items: readonly EmailNewsListItem[];
};

/** Inline styles for the optional list title. */
export function emailNewsListTitleStyle(): CSSProperties {
  return {
    margin: "0",
    paddingBottom: emailNewsListGap,
    fontFamily: emailNewsListFontFamily,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: emailNewsListForeground,
  };
}

/** Inline styles for each news item row. */
export function emailNewsListItemStyle(): CSSProperties {
  return {
    paddingTop: emailNewsListGap,
  };
}

/** Inline styles for the bullet cell. */
export function emailNewsListBulletStyle(): CSSProperties {
  return {
    paddingRight: emailNewsListGap,
    fontFamily: emailNewsListFontFamily,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: emailNewsListForeground,
    verticalAlign: "top",
  };
}

/** Inline styles for each news link. */
export function emailNewsListLinkStyle(): CSSProperties {
  return {
    fontFamily: emailNewsListFontFamily,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: emailNewsListForeground,
    textDecoration: "underline",
  };
}
