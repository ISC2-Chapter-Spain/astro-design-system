import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { PdfContentSection } from "../../organisms/pdf-content-section";
import { PdfCover } from "../../organisms/pdf-cover";
import { SiteFooter } from "../../organisms/site-footer";
import { SiteHeader } from "../../organisms/site-header";
import { MarketingPageShell } from "../../templates/marketing-page-shell";
import { type PdfSampleDocumentLocale, pdfSampleDocumentCopy } from "./copy";

export type PdfSampleDocumentProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: PdfSampleDocumentLocale;
};

/**
 * Shows PdfCover and PdfContentSection as a sample document in /ds.
 * Spanish and English copy live in the fixtures. The page does not call a print vendor.
 */
export function PdfSampleDocument({ locale = "es" }: PdfSampleDocumentProps) {
  const copy = pdfSampleDocumentCopy[locale];
  if (!copy) {
    throw new Error(`PdfSampleDocument locale ${locale} is not supported.`);
  }

  return (
    <MarketingPageShell
      id="pdf-sample"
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
        <div
          data-slot="pdf-sample-document"
          className="flex w-full flex-col gap-10 px-4 py-10"
        >
          <div className="flex w-full flex-col gap-4">
            <h1 className="font-sans text-2xl text-foreground">
              {copy.pageTitle}
            </h1>
            <p className="max-w-prose font-sans text-foreground">
              {copy.intro}
            </p>
          </div>
          <section
            id="cover"
            aria-labelledby="cover-heading"
            className="flex w-full flex-col gap-4"
          >
            <h2
              id="cover-heading"
              className="font-sans text-xl text-foreground"
            >
              {copy.coverHeading}
            </h2>
            <PdfCover
              id="pdf-cover"
              bodyId="cover-body"
              homeHref={copy.homeLink}
              logoSrc={copy.logoSrc}
              logoAlt={copy.logoAlt}
              title={copy.coverTitle}
              subtitle={copy.coverSubtitle}
              date={copy.coverDate}
            />
          </section>
          <section
            id="content-section"
            aria-labelledby="content-section-heading"
            className="flex w-full flex-col gap-4"
          >
            <h2
              id="content-section-heading"
              className="font-sans text-xl text-foreground"
            >
              {copy.contentHeading}
            </h2>
            <PdfContentSection
              id="pdf-content"
              bodyId="section-body"
              headerLabel={copy.contentHeaderLabel}
              heading={copy.contentSectionHeading}
              body={<p>{copy.contentBody}</p>}
              bullets={copy.contentBullets}
              pageLabel={copy.contentPageLabel}
            />
          </section>
        </div>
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
