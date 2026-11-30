import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

/** Fill for the email CTA cell. Matches emails/subset.json primary. */
export const emailButtonPrimary = "#3f8e44";

/** Text for the email CTA link. Matches emails/subset.json primary-foreground. */
export const emailButtonPrimaryForeground = "#000000";

/** Type stack for the email CTA. Matches emails/subset.json font.family. */
export const emailButtonFontFamily = "Arial, sans-serif";

/** Vertical padding. Matches emails/subset.json spacing.4. */
export const emailButtonPadY = "16px";

/** Horizontal padding. Matches emails/subset.json spacing.6. */
export const emailButtonPadX = "24px";

/** Corner for the email CTA. Matches emails/subset.json radius.base. */
export const emailButtonRadius = "0";

export type EmailButtonProps = Omit<
  ComponentPropsWithoutRef<"a">,
  "style" | "children" | "className" | "href"
> & {
  /** Destination for the call to action. */
  href: string;
  /** Visible label. The caller supplies the language. */
  children: ReactNode;
};

/** Inline styles for the colored table cell. */
export function emailButtonCellStyle(): CSSProperties {
  return {
    backgroundColor: emailButtonPrimary,
    borderRadius: emailButtonRadius,
  };
}

/** Inline styles for the anchor inside the cell. */
export function emailButtonLinkStyle(): CSSProperties {
  return {
    display: "inline-block",
    padding: `${emailButtonPadY} ${emailButtonPadX}`,
    fontFamily: emailButtonFontFamily,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: emailButtonPrimaryForeground,
    textDecoration: "none",
    borderRadius: emailButtonRadius,
  };
}
