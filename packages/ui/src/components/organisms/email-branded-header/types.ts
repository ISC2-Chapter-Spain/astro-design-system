import type { CSSProperties } from "react";

/**
 * Home destination for the masthead logo. Every chapter newsletter points at
 * the same chapter site, so the component fixes the value instead of taking it
 * from the caller.
 */
export const emailBrandedHeaderHomeHref = "https://www.isc2chapter-spain.com";

/** Fill for the newsletter masthead. Matches emails/subset.json primary. */
export const emailBrandedHeaderPrimary = "#3f8e44";

/** Text for the optional title. Matches emails/subset.json primary-foreground. */
export const emailBrandedHeaderPrimaryForeground = "#000000";

/** Type stack for the newsletter masthead. Matches emails/subset.json font.family. */
export const emailBrandedHeaderFontFamily = "Arial, sans-serif";

/** Inset on every side of the centered logo cell. Matches emails/subset.json spacing.1. */
export const emailBrandedHeaderLogoInset = "4px";

/** Space above the title. Matches emails/subset.json spacing.2. */
export const emailBrandedHeaderTitleGap = "8px";

/** Width of each side column flanking the centered title. */
export const emailBrandedHeaderTitleSideWidth = "25%";

/** Corner for the newsletter masthead. Matches emails/subset.json radius.base. */
export const emailBrandedHeaderRadius = "0";

export type EmailBrandedHeaderProps = {
  /** Id of the root table. Omitted when the caller does not need one. */
  id?: string;
  /** Optional chapter title under the logo. The caller supplies the language. */
  title?: string;
};

/** Inline styles for the full-width band cell. */
export function emailBrandedHeaderCellStyle(): CSSProperties {
  return {
    backgroundColor: emailBrandedHeaderPrimary,
    borderRadius: emailBrandedHeaderRadius,
  };
}

/** Inline styles for the centered logo cell inside the band. */
export function emailBrandedHeaderLogoCellStyle(): CSSProperties {
  return {
    paddingLeft: emailBrandedHeaderLogoInset,
    paddingRight: emailBrandedHeaderLogoInset,
    paddingTop: emailBrandedHeaderLogoInset,
    paddingBottom: emailBrandedHeaderLogoInset,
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

/** Inline styles for the optional centered title. */
export function emailBrandedHeaderTitleStyle(): CSSProperties {
  return {
    margin: "0",
    paddingTop: emailBrandedHeaderTitleGap,
    fontFamily: emailBrandedHeaderFontFamily,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: emailBrandedHeaderPrimaryForeground,
    textAlign: "center",
  };
}

/** Inline styles for the centered logo image. */
export function emailBrandedHeaderLogoStyle(): CSSProperties {
  return {
    display: "block",
    margin: "0 auto",
    border: "0",
    outline: "none",
    textDecoration: "none",
  };
}
