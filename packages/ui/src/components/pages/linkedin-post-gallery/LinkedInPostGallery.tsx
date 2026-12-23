import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { LinkedInPostCarouselSlide } from "../../organisms/linkedin-post-carousel-slide";
import { LinkedInPostSingleImage } from "../../organisms/linkedin-post-single-image";
import { SiteFooter } from "../../organisms/site-footer";
import { SiteHeader } from "../../organisms/site-header";
import { MarketingPageShell } from "../../templates/marketing-page-shell";
import {
  type LinkedInPostGalleryLocale,
  linkedInPostGalleryCopy,
} from "./copy";

export type LinkedInPostGalleryProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: LinkedInPostGalleryLocale;
};

/**
 * Shows LinkedInPostSingleImage and LinkedInPostCarouselSlide side by side in /ds.
 * Spanish and English copy live in the fixtures. The page does not publish to LinkedIn.
 */
export function LinkedInPostGallery({
  locale = "es",
}: LinkedInPostGalleryProps) {
  const copy = linkedInPostGalleryCopy[locale];
  if (!copy) {
    throw new Error(`LinkedInPostGallery locale ${locale} is not supported.`);
  }

  return (
    <MarketingPageShell
      id="linkedin-gallery"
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
          data-slot="linked-in-post-gallery"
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
            id="single-image"
            aria-labelledby="single-image-heading"
            className="flex w-full flex-col gap-4"
          >
            <h2
              id="single-image-heading"
              className="font-sans text-xl text-foreground"
            >
              {copy.singleHeading}
            </h2>
            <LinkedInPostSingleImage
              id="linkedin-single"
              homeHref={copy.homeLink}
              imageSrc={copy.imageSrc}
              imageAlt={copy.imageAlt}
              logoSrc={copy.logoSrc}
              logoAlt={copy.logoAlt}
              title={copy.singleTitle}
              description={copy.singleDescription}
            />
          </section>
          <section
            id="carousel-slide"
            aria-labelledby="carousel-slide-heading"
            className="flex w-full flex-col gap-4"
          >
            <h2
              id="carousel-slide-heading"
              className="font-sans text-xl text-foreground"
            >
              {copy.carouselHeading}
            </h2>
            <LinkedInPostCarouselSlide
              id="linkedin-carousel"
              homeHref={copy.homeLink}
              imageSrc={copy.imageSrc}
              imageAlt={copy.imageAlt}
              logoSrc={copy.logoSrc}
              logoAlt={copy.logoAlt}
              slideLabel={copy.slideLabel}
              title={copy.slideTitle}
              description={copy.slideDescription}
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
