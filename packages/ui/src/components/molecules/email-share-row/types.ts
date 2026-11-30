import type { CSSProperties } from "react";

/** Text for the optional title. Matches emails/subset.json foreground. */
export const emailShareRowForeground = "#0a0a0a";

/** Type stack for the email share row. Matches emails/subset.json font.family. */
export const emailShareRowFontFamily = "Arial, sans-serif";

/** Space after the title and between buttons. Matches emails/subset.json spacing.2. */
export const emailShareRowGap = "8px";

/** One generic share destination. Labels come from the caller. */
export type EmailShareRowItem = {
  label: string;
  href: string;
};

export type EmailShareRowProps = {
  /** Id of the root table. Omitted when the caller does not need one. */
  id?: string;
  /** Optional heading above the buttons. The caller supplies the language. */
  title?: string;
  /** Share URL buttons. The caller supplies the language and destinations. */
  items: readonly EmailShareRowItem[];
};

/** Inline styles for the optional share title. */
export function emailShareRowTitleStyle(): CSSProperties {
  return {
    margin: "0",
    paddingBottom: emailShareRowGap,
    fontFamily: emailShareRowFontFamily,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: emailShareRowForeground,
  };
}

/** Inline styles for each share button cell. */
export function emailShareRowCellStyle({
  first,
}: {
  first: boolean;
}): CSSProperties {
  return {
    paddingLeft: first ? "0" : emailShareRowGap,
    verticalAlign: "top",
  };
}
