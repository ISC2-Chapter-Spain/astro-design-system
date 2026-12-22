import { useId } from "react";
import { Link } from "../../atoms/link";
import { externalLinkAttributes } from "../../atoms/link/types";
import {
  type SearchGuidanceProps,
  searchGuidanceChevronVariants,
  searchGuidanceGroupVariants,
  searchGuidanceLabelVariants,
  searchGuidanceLinksVariants,
  searchGuidanceLinkVariants,
  searchGuidanceTipsVariants,
  searchGuidanceVariants,
} from "./types";

function GuidanceChevron() {
  return (
    <svg
      data-slot="search-guidance-chevron"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={searchGuidanceChevronVariants()}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/**
 * The guidance row of an opened search panel: the tips list, the recommended
 * destinations and the quick access links, each a labelled region whose label
 * is a plain text run rather than a heading, so the page heading outline does
 * not change. A group whose list is empty renders nothing.
 *
 * DOM order is tips, recommended, quick at every width. Below the medium
 * breakpoint the row stacks and the visual order swaps to quick, tips,
 * recommended through `order` utilities on the groups, so the reference's
 * narrow layout keeps the quick access links nearest the search field without
 * reordering the reading order. Links marked external open in a new browsing
 * context with `rel="noopener noreferrer"`. The caller supplies every string;
 * the molecule carries no copy of its own.
 */
export function SearchGuidance({
  tipsLabel,
  tips,
  recommendedLabel,
  recommended,
  quickLabel,
  quickLinks,
  className,
}: SearchGuidanceProps) {
  const id = useId();
  const tipsId = `${id}-tips`;
  const recommendedId = `${id}-recommended`;
  const quickId = `${id}-quick`;
  return (
    <div
      data-slot="search-guidance"
      className={searchGuidanceVariants({ className })}
    >
      {tips.length > 0 ? (
        <section
          data-slot="search-guidance-tips"
          aria-labelledby={tipsId}
          className={searchGuidanceGroupVariants("tips")}
        >
          <span
            id={tipsId}
            data-slot="search-guidance-label"
            className={searchGuidanceLabelVariants()}
          >
            {tipsLabel}
          </span>
          <ul className={searchGuidanceTipsVariants()}>
            {tips.map((tip, index) => (
              <li key={`${index}-${tip}`} data-slot="search-guidance-tip">
                {tip}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {recommended.length > 0 ? (
        <section
          data-slot="search-guidance-recommended"
          aria-labelledby={recommendedId}
          className={searchGuidanceGroupVariants("recommended")}
        >
          <span
            id={recommendedId}
            data-slot="search-guidance-label"
            className={searchGuidanceLabelVariants()}
          >
            {recommendedLabel}
          </span>
          <ul className={searchGuidanceLinksVariants()}>
            {recommended.map((item) => (
              <li key={`${item.href}-${item.label}`}>
                <Link
                  data-slot="search-guidance-link"
                  href={item.href}
                  underline={false}
                  variant="foreground"
                  className={searchGuidanceLinkVariants()}
                  {...externalLinkAttributes(item.external)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {quickLinks.length > 0 ? (
        <section
          data-slot="search-guidance-quick"
          aria-labelledby={quickId}
          className={searchGuidanceGroupVariants("quick")}
        >
          <span
            id={quickId}
            data-slot="search-guidance-label"
            className={searchGuidanceLabelVariants()}
          >
            {quickLabel}
          </span>
          <ul className={searchGuidanceLinksVariants(true)}>
            {quickLinks.map((item) => (
              <li key={`${item.href}-${item.label}`}>
                <Link
                  data-slot="search-guidance-link"
                  href={item.href}
                  underline={false}
                  variant="foreground"
                  className={searchGuidanceLinkVariants()}
                  {...externalLinkAttributes(item.external)}
                >
                  {item.label}
                  <GuidanceChevron />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
