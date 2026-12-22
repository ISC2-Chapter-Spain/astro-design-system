import { isValidElement, type ReactNode } from "react";
import { Image } from "../../atoms/image";
import { Link } from "../../atoms/link";
import {
  type SiteHeaderIconSubmenuImageIcon,
  type SiteHeaderIconSubmenuProps,
  siteHeaderIconSubmenuDescriptionVariants,
  siteHeaderIconSubmenuImageVariants,
  siteHeaderIconSubmenuItemTitleVariants,
  siteHeaderIconSubmenuLinkVariants,
  siteHeaderIconSubmenuListVariants,
  siteHeaderIconSubmenuTitleVariants,
  siteHeaderIconSubmenuVariants,
} from "./types";

function isImageIcon(icon: ReactNode): icon is SiteHeaderIconSubmenuImageIcon {
  return (
    typeof icon === "object" &&
    icon !== null &&
    !Array.isArray(icon) &&
    !isValidElement(icon) &&
    "src" in icon &&
    typeof (icon as { src: unknown }).src === "string"
  );
}

/**
 * A grid of icon links inside a SiteHeaderMenu. It is static markup: an
 * optional uppercase level-two heading over a grid of internal anchors, each
 * wrapping an inline SVG or image icon, a title, and a description. The caller
 * supplies every string and the icon node.
 */
export function SiteHeaderIconSubmenu({
  title,
  items,
  className,
}: SiteHeaderIconSubmenuProps) {
  return (
    <div
      data-slot="site-header-icon-submenu"
      className={siteHeaderIconSubmenuVariants({ className })}
    >
      {title ? (
        <h2
          data-slot="site-header-icon-submenu-title"
          className={siteHeaderIconSubmenuTitleVariants()}
        >
          {title}
        </h2>
      ) : null}
      <ul
        data-slot="site-header-icon-submenu-list"
        className={siteHeaderIconSubmenuListVariants()}
      >
        {items.map((item, index) => (
          <li key={`${item.href}-${index}`}>
            <Link
              data-slot="site-header-icon-submenu-link"
              href={item.href}
              variant="foreground"
              underline={false}
              className={siteHeaderIconSubmenuLinkVariants()}
            >
              {isImageIcon(item.icon) ? (
                <Image
                  data-slot="site-header-icon-submenu-image"
                  src={item.icon.src}
                  alt={item.icon.alt}
                  width={68}
                  height={68}
                  className={siteHeaderIconSubmenuImageVariants()}
                />
              ) : (
                item.icon
              )}
              <span
                data-slot="site-header-icon-submenu-item-body"
                className="flex w-full flex-col"
              >
                <span
                  data-slot="site-header-icon-submenu-item-title"
                  className={siteHeaderIconSubmenuItemTitleVariants()}
                >
                  {item.title}
                </span>
                <span
                  data-slot="site-header-icon-submenu-item-description"
                  className={siteHeaderIconSubmenuDescriptionVariants()}
                >
                  {item.description}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
