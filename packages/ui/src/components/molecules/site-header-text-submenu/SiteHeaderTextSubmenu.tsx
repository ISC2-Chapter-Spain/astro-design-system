import { Link } from "../../atoms/link";
import {
  type SiteHeaderTextSubmenuProps,
  siteHeaderTextSubmenuLinkVariants,
  siteHeaderTextSubmenuListVariants,
  siteHeaderTextSubmenuTitleVariants,
  siteHeaderTextSubmenuVariants,
} from "./types";

/**
 * A titled vertical list of plain links inside a SiteHeaderMenu. It is static
 * markup: an uppercase level-two heading and a list of internal anchors with
 * no target and no rel. The caller supplies every string.
 */
export function SiteHeaderTextSubmenu({
  title,
  links,
  className,
}: SiteHeaderTextSubmenuProps) {
  return (
    <div
      data-slot="site-header-text-submenu"
      className={siteHeaderTextSubmenuVariants({ className })}
    >
      <h2
        data-slot="site-header-text-submenu-title"
        className={siteHeaderTextSubmenuTitleVariants()}
      >
        {title}
      </h2>
      <ul
        data-slot="site-header-text-submenu-list"
        className={siteHeaderTextSubmenuListVariants()}
      >
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link
              data-slot="site-header-text-submenu-link"
              href={link.href}
              variant="foreground"
              underline={false}
              className={siteHeaderTextSubmenuLinkVariants()}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
