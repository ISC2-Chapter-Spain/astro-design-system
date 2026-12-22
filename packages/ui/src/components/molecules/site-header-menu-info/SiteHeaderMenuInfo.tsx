import {
  type SiteHeaderMenuInfoProps,
  siteHeaderMenuInfoDescriptionClass,
  siteHeaderMenuInfoTitleClass,
  siteHeaderMenuInfoVariants,
} from "./types";

/**
 * Shows the optional title and description block of a SiteHeaderMenu.
 * It is static markup: a level-two heading and a paragraph, with no icon, link, or state.
 * Both strings come from the caller, so the same block can show Spanish or English.
 */
export function SiteHeaderMenuInfo({
  title,
  description,
  className,
}: SiteHeaderMenuInfoProps) {
  return (
    <div
      data-slot="site-header-menu-info"
      className={siteHeaderMenuInfoVariants({ className })}
    >
      <h2
        data-slot="site-header-menu-info-title"
        className={siteHeaderMenuInfoTitleClass}
      >
        {title}
      </h2>
      <p
        data-slot="site-header-menu-info-description"
        className={siteHeaderMenuInfoDescriptionClass}
      >
        {description}
      </p>
    </div>
  );
}
