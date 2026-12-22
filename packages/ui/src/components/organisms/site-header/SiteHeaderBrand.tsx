import { Image } from "../../atoms/image";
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
    <Link
      data-slot="site-header-logo"
      href={homeHref}
      underline={false}
      className={`${siteHeaderBrandVariants()} text-inherit!`}
    >
      <Image
        src={logoSrc}
        alt={logoAlt ?? wordmark ?? ""}
        loading="eager"
        className={`${siteHeaderLogoClass} max-w-none!`}
      />
    </Link>
  );
}
