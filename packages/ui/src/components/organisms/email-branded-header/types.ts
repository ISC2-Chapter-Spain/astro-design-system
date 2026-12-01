import type { CSSProperties } from "react";

/** Fill for the email masthead. Matches emails/subset.json primary. */
export const emailBrandedHeaderPrimary = "#3f8e44";

/** Text for the optional title. Matches emails/subset.json primary-foreground. */
export const emailBrandedHeaderPrimaryForeground = "#000000";

/** Type stack for the email masthead. Matches emails/subset.json font.family. */
export const emailBrandedHeaderFontFamily = "Arial, sans-serif";

/** Outer padding. Matches emails/subset.json spacing.6. */
export const emailBrandedHeaderPad = "24px";

/** Space above the title. Matches emails/subset.json spacing.2. */
export const emailBrandedHeaderTitleGap = "8px";

/** Corner for the email masthead. Matches emails/subset.json radius.base. */
export const emailBrandedHeaderRadius = "0";

export type EmailBrandedHeaderProps = {
  /** Id of the root table. Omitted when the caller does not need one. */
  id?: string;
  /** Home destination for the logo. */
  homeHref: string;
  /** Logo image source. The caller hosts the asset. */
  logoSrc: string;
  /** Meaningful alt for the logo. The caller supplies the language. */
  logoAlt: string;
  /** Optional chapter title under the logo. The caller supplies the language. */
  title?: string;
};

/** Inline styles for the colored masthead cell. */
export function emailBrandedHeaderCellStyle(): CSSProperties {
  return {
    backgroundColor: emailBrandedHeaderPrimary,
    padding: emailBrandedHeaderPad,
    borderRadius: emailBrandedHeaderRadius,
  };
}

/** Inline styles for the logo link. */
export function emailBrandedHeaderLinkStyle(): CSSProperties {
  return {
    display: "block",
    width: "100%",
    textDecoration: "none",
    borderRadius: emailBrandedHeaderRadius,
  };
}

/** Inline styles for the optional title. */
export function emailBrandedHeaderTitleStyle(): CSSProperties {
  return {
    margin: "0",
    paddingTop: emailBrandedHeaderTitleGap,
    fontFamily: emailBrandedHeaderFontFamily,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: emailBrandedHeaderPrimaryForeground,
  };
}

/** Inline styles for the logo image. */
export function emailBrandedHeaderLogoStyle(): CSSProperties {
  return {
    display: "block",
    border: "0",
    outline: "none",
    textDecoration: "none",
  };
}
