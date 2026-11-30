import type { CSSProperties } from "react";

/** Fill for the email post card. Matches emails/subset.json background. */
export const emailPostCardBackground = "#ffffff";

/** Text for title and excerpt. Matches emails/subset.json foreground. */
export const emailPostCardForeground = "#0a0a0a";

/** Border for the email post card. Matches emails/subset.json border. */
export const emailPostCardBorder = "#e5e5e5";

/** Type stack for the email post card. Matches emails/subset.json font.family. */
export const emailPostCardFontFamily = "Arial, sans-serif";

/** Outer padding and title gap. Matches emails/subset.json spacing.4. */
export const emailPostCardPad = "16px";

/** Space above the excerpt. Matches emails/subset.json spacing.2. */
export const emailPostCardExcerptGap = "8px";

/** Corner for the email post card. Matches emails/subset.json radius.base. */
export const emailPostCardRadius = "0";

export type EmailPostCardProps = {
  /** Id of the root table. Omitted when the caller does not need one. */
  id?: string;
  /** Story image source. The caller hosts the asset. */
  imageSrc: string;
  /** Meaningful alt for the story image. The caller supplies the language. */
  imageAlt: string;
  /** Story title. The caller supplies the language. */
  title: string;
  /** Short excerpt under the title. The caller supplies the language. */
  excerpt: string;
  /** Destination for the image link and the CTA. */
  href: string;
  /** CTA label. The caller supplies the language. */
  ctaLabel: string;
};

/** Inline styles for the bordered post card cell. */
export function emailPostCardCellStyle(): CSSProperties {
  return {
    backgroundColor: emailPostCardBackground,
    border: `1px solid ${emailPostCardBorder}`,
    padding: emailPostCardPad,
    borderRadius: emailPostCardRadius,
  };
}

/** Inline styles for the image link. */
export function emailPostCardImageLinkStyle(): CSSProperties {
  return {
    display: "block",
    textDecoration: "none",
    borderRadius: emailPostCardRadius,
  };
}

/** Inline styles for the story image. */
export function emailPostCardImageStyle(): CSSProperties {
  return {
    display: "block",
    width: "100%",
    border: "0",
    outline: "none",
    textDecoration: "none",
  };
}

/** Inline styles for the story title. */
export function emailPostCardTitleStyle(): CSSProperties {
  return {
    margin: "0",
    paddingTop: emailPostCardPad,
    fontFamily: emailPostCardFontFamily,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: emailPostCardForeground,
  };
}

/** Inline styles for the story excerpt. */
export function emailPostCardExcerptStyle(): CSSProperties {
  return {
    margin: "0",
    paddingTop: emailPostCardExcerptGap,
    paddingBottom: emailPostCardPad,
    fontFamily: emailPostCardFontFamily,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: emailPostCardForeground,
  };
}
