import { Link } from "../../atoms/link";
import { siteHeaderBrandVariants, siteHeaderLogoClass } from "./types";

/**
 * The brand link of the header: the logo when a source is supplied, and the
 * wordmark as a text fallback when there is none.
 */
export function SiteHeaderBrand({
  homeHref,
  wordmark,
  logoSrc,
  logoAlt,
}: {
  homeHref: string;
  wordmark?: string;
  logoSrc?: string;
  logoAlt?: string;
}) {
  if (!logoSrc) {
    if (!wordmark) {
      return null;
    }
    return (
      <Link href={homeHref} variant="foreground" className="shrink-0">
        {wordmark}
      </Link>
    );
  }
  return (
    <a
      data-slot="site-header-logo"
      href={homeHref}
      className={siteHeaderBrandVariants()}
    >
      <img
        src={logoSrc}
        alt={logoAlt ?? wordmark ?? ""}
        className={siteHeaderLogoClass}
      />
    </a>
  );
}
