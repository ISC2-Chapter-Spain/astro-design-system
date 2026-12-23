import {
  chapterMarkLogoSrc,
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { Link } from "../../atoms/link";
import type { InsightCardProps } from "../../molecules/insight-card";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteFooter } from "../../organisms/site-footer";
import { SiteHeader } from "../../organisms/site-header";
import { InsightsIndexShell } from "../../templates/insights-index-shell";
import { type InsightsIndexDemoLocale, insightsIndexDemoCopy } from "./copy";

export type InsightsIndexDemoProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: InsightsIndexDemoLocale;
};

/**
 * Composes the chapter news listing from the fixture copy.
 * The cover slot uses the chapter emblem because the package ships no article imagery.
 */
export function InsightsIndexDemo({ locale = "es" }: InsightsIndexDemoProps) {
  const copy = insightsIndexDemoCopy[locale];
  if (!copy) {
    throw new Error(`InsightsIndexDemo locale ${locale} is not supported.`);
  }
  const items: InsightCardProps[] = copy.articles.map((article) => ({
    href: article.href,
    title: article.title,
    imageSrc: chapterMarkLogoSrc,
    imageAlt: article.imageAlt,
    date: article.date,
    dateTime: article.dateTime,
    category: article.category,
  }));

  return (
    <InsightsIndexShell
      id="insights-page"
      title={copy.title}
      intro={copy.intro}
      items={items}
      emptyLabel={copy.emptyLabel}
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
      footer={
        <SiteFooter
          label={copy.footerLabel}
          groups={copy.groups}
          legal={copy.legal}
          logoSrc={chapterSpainLockupOnDarkLogoSrc}
          logoAlt={chapterSpainLogoAlt}
          logoHref={copy.homeHref}
          socialLinks={copy.socialLinks}
        />
      }
    />
  );
}
