import { createElement } from "react";
import { Image } from "../../atoms/image";
import { Link } from "../../atoms/link";
import {
  type SiteHeaderImageCtaProps,
  siteHeaderImageCtaBodyVariants,
  siteHeaderImageCtaImageVariants,
  siteHeaderImageCtaLinkTextVariants,
  siteHeaderImageCtaOverlayVariants,
  siteHeaderImageCtaTitleVariants,
  siteHeaderImageCtaVariants,
} from "./types";

/**
 * Shows one square background-image link block: a single anchor with a black
 * gradient scrim, a covering image, and a title with a CTA label at the bottom.
 */
export function SiteHeaderImageCta({
  href,
  title,
  linkText,
  image,
  titleAs = "h2",
  className,
}: SiteHeaderImageCtaProps) {
  return (
    <Link
      href={href}
      variant="foreground"
      underline={false}
      data-slot="site-header-image-cta"
      className={siteHeaderImageCtaVariants({ className })}
    >
      <span
        data-slot="site-header-image-cta-overlay"
        className={siteHeaderImageCtaOverlayVariants()}
      />
      <Image
        src={image.src}
        alt={image.alt}
        decoding="async"
        data-slot="site-header-image-cta-image"
        className={siteHeaderImageCtaImageVariants()}
      />
      <div
        data-slot="site-header-image-cta-body"
        className={siteHeaderImageCtaBodyVariants()}
      >
        {createElement(
          titleAs,
          {
            "data-slot": "site-header-image-cta-title",
            className: siteHeaderImageCtaTitleVariants(),
          },
          title,
        )}
        <div className="flex justify-between flex-col sm:flex-row">
          <p
            data-slot="site-header-image-cta-link-text"
            className={siteHeaderImageCtaLinkTextVariants()}
          >
            {linkText}
          </p>
        </div>
      </div>
    </Link>
  );
}
