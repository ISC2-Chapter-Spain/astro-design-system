import { useId } from "react";
import { Link } from "../../atoms/link";
import { SheetContent, SheetTitle } from "../../atoms/sheet";
import { ChevronIcon } from "./SiteHeaderIcons";
import {
  type SiteHeaderMiniCart,
  siteHeaderMiniCartChevronClass,
  siteHeaderMiniCartColumnClass,
  siteHeaderMiniCartEmptyClass,
  siteHeaderMiniCartEmptyHeadlineClass,
  siteHeaderMiniCartEmptyLineClass,
  siteHeaderMiniCartHeaderClass,
  siteHeaderMiniCartLinkClass,
  siteHeaderMiniCartLinkLabelClass,
  siteHeaderMiniCartLinksClass,
  siteHeaderMiniCartLinksLabelClass,
  siteHeaderMiniCartListClass,
} from "./types";

/**
 * The right-hand mini cart drawer. It is the sheet atom at its wide size, so
 * the width, the full viewport height, the overlay, the focus trap and the
 * dismissal contract come from the atom, while every visible string arrives
 * through `miniCart`. The close control is the atom's single one and takes its
 * accessible name from `closeLabel`; it sits at the panel's top right, so the
 * header row reserves the room instead of adding a second control. The header
 * row and the empty state hold still while the suggested links scroll inside
 * the remaining height. With no suggested links the group is not rendered.
 */
export function SiteHeaderMiniCartPanel({
  miniCart,
}: {
  miniCart: SiteHeaderMiniCart;
}) {
  const labelId = useId();
  const links = miniCart.suggestedLinks ?? [];
  return (
    <SheetContent side="right" size="wide" closeLabel={miniCart.closeLabel}>
      <div
        data-slot="site-header-minicart"
        className={siteHeaderMiniCartColumnClass}
      >
        <div
          data-slot="site-header-minicart-header"
          className={siteHeaderMiniCartHeaderClass}
        >
          <SheetTitle>{miniCart.title}</SheetTitle>
        </div>
        <div
          data-slot="site-header-minicart-empty"
          className={siteHeaderMiniCartEmptyClass}
        >
          <p
            data-slot="site-header-minicart-empty-line"
            className={siteHeaderMiniCartEmptyLineClass}
          >
            {miniCart.emptyLine}
          </p>
          <p
            data-slot="site-header-minicart-empty-headline"
            className={siteHeaderMiniCartEmptyHeadlineClass}
          >
            {miniCart.emptyHeadline}
          </p>
        </div>
        {links.length > 0 ? (
          <section
            data-slot="site-header-minicart-links"
            aria-labelledby={labelId}
            className={siteHeaderMiniCartLinksClass}
          >
            <h3
              id={labelId}
              data-slot="site-header-minicart-links-label"
              className={siteHeaderMiniCartLinksLabelClass}
            >
              {miniCart.suggestedLabel}
            </h3>
            <ul
              data-slot="site-header-minicart-list"
              className={siteHeaderMiniCartListClass}
            >
              {links.map((link, index) => (
                <li
                  key={`${link.href}-${index}`}
                  data-slot="site-header-minicart-item"
                >
                  <Link
                    href={link.href}
                    variant="foreground"
                    className={siteHeaderMiniCartLinkClass}
                  >
                    <span
                      data-slot="site-header-minicart-link-label"
                      className={siteHeaderMiniCartLinkLabelClass}
                    >
                      {link.label}
                    </span>
                    <ChevronIcon className={siteHeaderMiniCartChevronClass} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </SheetContent>
  );
}
