import { Link } from "../../atoms/link";
import { ContentCard } from "../../molecules/content-card";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteHeader } from "../../organisms/site-header";
import { DocsCatalogShell } from "../../templates/docs-catalog-shell";
import { type DocsCatalogIndexLocale, docsCatalogIndexCopy } from "./copy";

export type DocsCatalogIndexProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: DocsCatalogIndexLocale;
};

/**
 * Composes the design-system catalog index.
 * Spanish and English copy live in the fixtures. The page does not load a CMS.
 */
export function DocsCatalogIndex({ locale = "es" }: DocsCatalogIndexProps) {
  const copy = docsCatalogIndexCopy[locale];
  if (!copy) {
    throw new Error(`DocsCatalogIndex locale ${locale} is not supported.`);
  }
  return (
    <DocsCatalogShell
      id="catalog"
      mainId="content"
      header={
        <SiteHeader
          brand={
            <Link href={copy.homeHref} variant="foreground" underline={false}>
              {copy.wordmark}
            </Link>
          }
          menus={copy.menus.map((menu) => ({
            id: menu.id,
            label: menu.label,
            content: (
              <SiteHeaderTextSubmenu title={menu.title} links={menu.links} />
            ),
          }))}
          skipLabel={copy.skipLabel}
          skipHref="#content"
          navLabel={copy.navLabel}
          searchLabel={copy.searchLabel}
          placeholder={copy.searchPlaceholder}
          submitLabel={copy.searchSubmitLabel}
          guidanceItems={copy.searchGuidance}
          showCart={copy.showCart}
          utilityCta={
            <Link
              href={copy.utilityCta.href}
              variant="foreground"
              className="text-white-00"
            >
              {copy.utilityCta.label}
            </Link>
          }
          currency={{
            label: copy.currencyLabel,
            value: copy.currency,
            options: copy.currencyOptions,
          }}
        />
      }
      sidebar={
        <nav
          aria-label={copy.sidebarLabel}
          data-slot="docs-catalog-index-nav"
          className="w-full p-4"
        >
          <ul className="flex w-full flex-col gap-2">
            {copy.sections.map((section) => (
              <li key={section.href}>
                <Link href={section.href} variant="foreground">
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      }
      main={
        <div className="flex w-full flex-col gap-8 p-6">
          <h1 className="font-sans text-2xl text-foreground">{copy.title}</h1>
          <p className="max-w-prose font-sans text-foreground">
            {copy.description}
          </p>
          <section
            id="pages"
            aria-label={copy.pagesLabel}
            className="flex w-full flex-col"
          >
            <ContentCard
              badge={copy.demoBadge}
              title={copy.demoTitle}
              text={copy.demoText}
              href={copy.demoHref}
              linkLabel={copy.demoLinkLabel}
            />
          </section>
        </div>
      }
    />
  );
}
