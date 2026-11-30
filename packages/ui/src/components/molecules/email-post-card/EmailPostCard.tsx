import { EmailButton } from "../../atoms/email-button";
import {
  type EmailPostCardProps,
  emailPostCardBackground,
  emailPostCardCellStyle,
  emailPostCardExcerptStyle,
  emailPostCardImageLinkStyle,
  emailPostCardImageStyle,
  emailPostCardTitleStyle,
} from "./types";

/**
 * Renders a table-safe newsletter story card with image, title, excerpt, and CTA.
 * Colors come from the email token subset. The card composes EmailButton and does not send mail.
 */
export function EmailPostCard({
  id,
  imageSrc,
  imageAlt,
  title,
  excerpt,
  href,
  ctaLabel,
}: EmailPostCardProps) {
  return (
    <table
      id={id}
      data-slot="email-post-card"
      role="presentation"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      border={0}
    >
      <tbody>
        <tr>
          <td
            bgcolor={emailPostCardBackground}
            style={emailPostCardCellStyle()}
          >
            <table
              role="presentation"
              width="100%"
              cellPadding={0}
              cellSpacing={0}
              border={0}
            >
              <tbody>
                <tr>
                  <td>
                    <a href={href} style={emailPostCardImageLinkStyle()}>
                      <img
                        src={imageSrc}
                        alt={imageAlt}
                        style={emailPostCardImageStyle()}
                      />
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style={emailPostCardTitleStyle()}>{title}</td>
                </tr>
                <tr>
                  <td style={emailPostCardExcerptStyle()}>{excerpt}</td>
                </tr>
                <tr>
                  <td>
                    <EmailButton href={href}>{ctaLabel}</EmailButton>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
