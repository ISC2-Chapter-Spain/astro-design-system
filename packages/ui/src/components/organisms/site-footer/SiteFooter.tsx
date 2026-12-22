import { Image } from "../../atoms/image";
import { Link } from "../../atoms/link";
import { VisuallyHidden } from "../../particles/visually-hidden";
import {
  type SiteFooterGroup,
  type SiteFooterProps,
  type SiteFooterSocialLink,
  siteFooterParts,
  siteFooterVariants,
} from "./types";

/**
 * Shows the chapter footer: brand lockup, tagline, accordion link groups, then the legal line,
 * an optional sitemap destination, and social icon links.
 *
 * Every label, destination and asset comes from the caller. The band swaps the foreground and
 * background tokens, so the dark surface needs no alias while `.dark` stays empty.
 * Each group is its own navigation landmark and discloses with a native `details` that
 * starts closed: the reader opens a group from its `summary` to see its links.
 */
/**
 * Footer links compose `Link` with the underline off. The atom base hands the link the
 * primary text token and its own focus ring, while the band paints on the inverted surface,
 * so each footer link carries `text-background!`, `hover:text-background/80!` and
 * `focus-visible:ring-background!` to keep the band colours.
 */
const footerLinkClass = `${siteFooterParts.link} text-background! hover:text-background/80! focus-visible:ring-background!`;

export function SiteFooter({
  label,
  groups,
  legal,
  logoSrc,
  logoAlt,
  logoHref,
  tagline,
  sitemap,
  socialLinks = [],
  className,
}: SiteFooterProps) {
  const social = socialLinks ?? [];
  return (
    <footer
      data-slot="site-footer"
      role="contentinfo"
      aria-label={label}
      className={siteFooterVariants({ className })}
    >
      <div className={siteFooterParts.inner}>
        {logoSrc ? (
          <FooterBrand
            logoSrc={logoSrc}
            logoAlt={logoAlt}
            logoHref={logoHref}
          />
        ) : null}
        <div className={siteFooterParts.middle}>
          {tagline ? (
            <p className={siteFooterParts.tagline}>{tagline}</p>
          ) : null}
          <div className={siteFooterParts.groups}>
            {groups.map((group, index) => (
              <FooterGroup key={`${group.label}-${index}`} group={group} />
            ))}
          </div>
        </div>
        <div className={siteFooterParts.bottom}>
          <div className={siteFooterParts.legal}>
            <p>{legal}</p>
            {sitemap ? (
              <Link
                className={footerLinkClass}
                href={sitemap.href}
                underline={false}
              >
                {sitemap.label}
              </Link>
            ) : null}
          </div>
          {social.length > 0 ? <FooterSocial links={social} /> : null}
        </div>
      </div>
    </footer>
  );
}

function FooterBrand({
  logoSrc,
  logoAlt,
  logoHref,
}: Pick<SiteFooterProps, "logoSrc" | "logoAlt" | "logoHref">) {
  const image = (
    <Image
      data-slot="site-footer-logo"
      src={logoSrc}
      alt={logoAlt ?? ""}
      className={`${siteFooterParts.logo} max-w-none!`}
    />
  );
  if (logoHref) {
    return (
      <Link
        className={`${siteFooterParts.brand} flex! focus-visible:ring-background!`}
        href={logoHref}
        underline={false}
      >
        {image}
      </Link>
    );
  }
  return <div className={siteFooterParts.brand}>{image}</div>;
}

function FooterGroup({ group }: { group: SiteFooterGroup }) {
  return (
    <nav aria-label={group.label} className={siteFooterParts.group}>
      <details className="group">
        <summary className={siteFooterParts.groupLabel}>
          <span>{group.label}</span>
          <span aria-hidden="true" className={siteFooterParts.groupCaret}>
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="size-3 fill-current"
            >
              <path d="M50.1017 68L15 33L30.4312 33L57.8173 60.3062L50.1017 68Z" />
              <path d="M42.3861 60.3062L70.2301 33.2061L85 33.2061L50.1017 68L42.3861 60.3062Z" />
            </svg>
          </span>
        </summary>
        <ul className={siteFooterParts.groupLinks}>
          {group.links.map((link) => (
            <li key={link.href}>
              <Link
                className={footerLinkClass}
                href={link.href}
                underline={false}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

/**
 * LinkedIn mark copied from simple-icons (CC0), inner glyph only, so the square
 * that boxes the mark in the source stays off and the band shows through.
 */
const linkedInGlyphPath =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z";

function LinkedInGlyph() {
  return (
    <svg
      data-slot="site-footer-social-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={siteFooterParts.socialIcon}
    >
      <path fill="currentColor" d={linkedInGlyphPath} />
    </svg>
  );
}

function FooterSocial({ links }: { links: readonly SiteFooterSocialLink[] }) {
  return (
    <ul className={siteFooterParts.social}>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            className={`${siteFooterParts.socialLink} rounded-full! text-inherit! focus-visible:ring-background!`}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            underline={false}
          >
            <VisuallyHidden>{link.label}</VisuallyHidden>
            {link.iconSrc ? (
              <Image
                data-slot="site-footer-social-icon"
                src={link.iconSrc}
                alt=""
                className={`${siteFooterParts.socialIcon} max-w-none!`}
              />
            ) : (
              <LinkedInGlyph />
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
