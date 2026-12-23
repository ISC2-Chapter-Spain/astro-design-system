import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { HomeBanner } from "../../organisms/home-banner";
import { InsightsSection } from "../../organisms/insights-section";
import { MissionSection } from "../../organisms/mission-section";
import { SiteFooter } from "../../organisms/site-footer";
import { SiteHeader } from "../../organisms/site-header";
import { MarketingPageShell } from "../../templates/marketing-page-shell";
import { type HomeDemoLocale, homeDemoCopy } from "./copy";

export type HomeDemoProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: HomeDemoLocale;
};

/**
 * Composes the chapter homepage from the marketing shell.
 * Spanish and English copy live in the fixtures. The page does not load a CMS.
 */
export function HomeDemo({ locale = "es" }: HomeDemoProps) {
  const copy = homeDemoCopy[locale];
  if (!copy) {
    throw new Error(`HomeDemo locale ${locale} is not supported.`);
  }
  return (
    <MarketingPageShell
      id="home"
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
      main={
        <>
          <HomeBanner
            id="hero"
            eyebrow={copy.heroEyebrow}
            title={copy.heroTitle}
            description={copy.heroDescription}
            imageSrc={copy.heroImageSrc}
            imageAlt={copy.heroImageAlt}
            actionLabel={copy.heroAction}
            secondaryLabel={copy.heroSecondary}
          />
          <MissionSection
            id="mission"
            title={copy.missionTitle}
            description={copy.missionDescription}
            objectives={copy.objectives}
            actionLabel={copy.missionAction}
          />
          <InsightsSection
            id="agenda"
            title={copy.insightsTitle}
            items={copy.insights}
          />
        </>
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
