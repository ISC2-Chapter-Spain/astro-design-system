import type { CSSProperties } from "react";

/** Band fill for the email footer. Matches emails/subset.json foreground. */
export const emailBrandedFooterBand = "#0a0a0a";

/** Legal and link text color. Matches emails/subset.json background. */
export const emailBrandedFooterText = "#ffffff";

/** Type stack for the email footer. Matches emails/subset.json font.family. */
export const emailBrandedFooterFontFamily = "Arial, sans-serif";

/** Outer padding. Matches emails/subset.json spacing.6. */
export const emailBrandedFooterPad = "24px";

/** Space above legal and link rows. Matches emails/subset.json spacing.2. */
export const emailBrandedFooterRowGap = "8px";

/** Corner for the email footer. Matches emails/subset.json radius.base. */
export const emailBrandedFooterRadius = "0";

/** Home destination the footer logo links to. */
export const emailBrandedFooterHomeHref = "https://www.isc2chapter-spain.com";

/** Coupled unsubscribe pair: a destination and its link text arrive together or not at all. */
export type EmailBrandedFooterUnsubscribePair =
  | { unsubscribeHref: string; unsubscribeLabel: string }
  | { unsubscribeHref?: never; unsubscribeLabel?: never };

/** Coupled web version pair: a destination and its link text arrive together or not at all. */
export type EmailBrandedFooterWebVersionPair =
  | { webVersionHref: string; webVersionLabel: string }
  | { webVersionHref?: never; webVersionLabel?: never };

export type EmailBrandedFooterProps = {
  /** Id of the root table. Omitted when the caller does not need one. */
  id?: string;
  /** Required legal line under the logo. The caller supplies the language. */
  legal: string;
} & EmailBrandedFooterUnsubscribePair &
  EmailBrandedFooterWebVersionPair;

/** Inline styles for the dark footer band. */
export function emailBrandedFooterCellStyle(): CSSProperties {
  return {
    backgroundColor: emailBrandedFooterBand,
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

/** Inline styles for the legal line. */
export function emailBrandedFooterLegalStyle(): CSSProperties {
  return {
    margin: "0",
    paddingTop: emailBrandedFooterRowGap,
    fontFamily: emailBrandedFooterFontFamily,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: emailBrandedFooterText,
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
    color: emailBrandedFooterText,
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
