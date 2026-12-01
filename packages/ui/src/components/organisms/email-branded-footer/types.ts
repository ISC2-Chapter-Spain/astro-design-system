import type { CSSProperties } from "react";

/** Fill for the email footer. Matches emails/subset.json muted. */
export const emailBrandedFooterMuted = "#f5f5f5";

/** Text and link color. Matches emails/subset.json foreground. */
export const emailBrandedFooterForeground = "#0a0a0a";

/** Type stack for the email footer. Matches emails/subset.json font.family. */
export const emailBrandedFooterFontFamily = "Arial, sans-serif";

/** Outer padding. Matches emails/subset.json spacing.6. */
export const emailBrandedFooterPad = "24px";

/** Space above legal and link rows. Matches emails/subset.json spacing.2. */
export const emailBrandedFooterRowGap = "8px";

/** Corner for the email footer. Matches emails/subset.json radius.base. */
export const emailBrandedFooterRadius = "0";

export type EmailBrandedFooterProps = {
  /** Id of the root table. Omitted when the caller does not need one. */
  id?: string;
  /** Home destination for the logo. */
  homeHref: string;
  /** Logo image source. The caller hosts the asset. */
  logoSrc: string;
  /** Meaningful alt for the logo. The caller supplies the language. */
  logoAlt: string;
  /** Unsubscribe destination. The caller hosts the ESP or form. */
  unsubscribeHref: string;
  /** Unsubscribe link text. The caller supplies the language. */
  unsubscribeLabel: string;
  /** Browser (web version) destination. */
  webVersionHref: string;
  /** Web version link text. The caller supplies the language. */
  webVersionLabel: string;
  /** Optional legal line under the logo. The caller supplies the language. */
  legal?: string;
};

/** Inline styles for the muted footer cell. */
export function emailBrandedFooterCellStyle(): CSSProperties {
  return {
    backgroundColor: emailBrandedFooterMuted,
    padding: emailBrandedFooterPad,
    borderRadius: emailBrandedFooterRadius,
  };
}

/** Inline styles for the logo link. */
export function emailBrandedFooterLogoLinkStyle(): CSSProperties {
  return {
    display: "block",
    width: "100%",
    textDecoration: "none",
    borderRadius: emailBrandedFooterRadius,
  };
}

/** Inline styles for the logo image. */
export function emailBrandedFooterLogoStyle(): CSSProperties {
  return {
    display: "block",
    border: "0",
    outline: "none",
    textDecoration: "none",
  };
}

/** Inline styles for the optional legal line. */
export function emailBrandedFooterLegalStyle(): CSSProperties {
  return {
    margin: "0",
    paddingTop: emailBrandedFooterRowGap,
    fontFamily: emailBrandedFooterFontFamily,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: emailBrandedFooterForeground,
  };
}

/** Inline styles for unsubscribe and web version links. */
export function emailBrandedFooterLinkStyle(): CSSProperties {
  return {
    display: "inline-block",
    fontFamily: emailBrandedFooterFontFamily,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: emailBrandedFooterForeground,
    textDecoration: "underline",
    borderRadius: emailBrandedFooterRadius,
  };
}

/** Inline styles for the link row cells. */
export function emailBrandedFooterLinkRowStyle(): CSSProperties {
  return {
    paddingTop: emailBrandedFooterRowGap,
  };
}
