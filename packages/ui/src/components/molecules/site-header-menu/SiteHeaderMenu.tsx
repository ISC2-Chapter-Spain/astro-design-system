import { Link } from "../../atoms/link";
import { externalLinkAttributes } from "../../atoms/link/types";
import {
  type SiteHeaderMenuProps,
  siteHeaderMenuColumnVariants,
  siteHeaderMenuHeadingVariants,
  siteHeaderMenuLinkVariants,
  siteHeaderMenuTitleVariants,
  siteHeaderMenuVariants,
} from "./types";

/**
 * The grouped desktop panel of a navigation item: the panel title in the first
 * grid cell and one cell per link column, each column on a single line. A
 * column without a heading renders its links alone. Links marked external open
 * in a new browsing context with `rel="noopener noreferrer"`. The caller
 * supplies every string; the panel carries no copy of its own.
 */
export function SiteHeaderMenu({
  title,
  columns,
  className,
}: SiteHeaderMenuProps) {
  return (
    <div
      data-slot="site-header-menu"
      className={siteHeaderMenuVariants({ className })}
    >
      <h2
        data-slot="site-header-menu-title"
        className={siteHeaderMenuTitleVariants()}
      >
        {title}
      </h2>
      {columns.map((column, index) => (
        <div
          key={`${column.heading ?? "column"}-${index}`}
          data-slot="site-header-menu-column"
          className={siteHeaderMenuColumnVariants()}
        >
          {column.heading ? (
            <h3
              data-slot="site-header-menu-heading"
              className={siteHeaderMenuHeadingVariants()}
            >
              {column.heading}
            </h3>
          ) : null}
          {column.items.map((item) => (
            <Link
              key={`${item.href}-${item.label}`}
              data-slot="site-header-menu-link"
              href={item.href}
              underline={false}
              className={siteHeaderMenuLinkVariants()}
              {...externalLinkAttributes(item.external)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
