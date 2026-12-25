import { Link } from "../../atoms/link";
import { ContentCard } from "../../molecules/content-card";
import {
  type NewsletterWebPreviewLocale,
  newsletterWebPreviewCopy,
} from "./copy";

export type NewsletterWebPreviewProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: NewsletterWebPreviewLocale;
};

/**
 * Shows one newsletter in the browser.
 * The page keeps its own web header, main and footer markup instead of the
 * email newsletter shell, because the browser preview is not an email.
 * Spanish and English copy live in the fixtures. The page does not send the message.
 */
export function NewsletterWebPreview({
  locale = "es",
}: NewsletterWebPreviewProps) {
  const copy = newsletterWebPreviewCopy[locale];
  if (!copy) {
    throw new Error(`NewsletterWebPreview locale ${locale} is not supported.`);
  }
  return (
    <div
      id="newsletter"
      data-slot="newsletter-web-preview"
      className="w-full bg-background font-sans"
    >
      <div className="mx-auto w-full max-w-xl">
        <header
          data-slot="newsletter-web-preview-header"
          className="flex w-full flex-col gap-2 p-6"
        >
          <Link
            href="#content"
            variant="foreground"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:px-3 focus:py-2"
          >
            {copy.skipLabel}
          </Link>
          <Link href={copy.homeHref} variant="foreground">
            {copy.wordmark}
          </Link>
        </header>
        <main id="content" className="flex w-full flex-col gap-6 p-6">
          <h1 className="font-sans text-2xl text-foreground">{copy.title}</h1>
          <p className="max-w-prose font-sans text-foreground">
            {copy.description}
          </p>
          <ContentCard
            badge={copy.storyBadge}
            title={copy.storyTitle}
            text={copy.storyText}
            href={copy.storyHref}
            linkLabel={copy.storyLinkLabel}
          />
        </main>
        <footer
          role="contentinfo"
          aria-label={copy.footerLabel}
          data-slot="newsletter-web-preview-footer"
          className="flex w-full flex-col gap-2 p-6"
        >
          <p className="font-sans text-foreground">{copy.legal}</p>
          <Link href={copy.catalogHref} variant="foreground">
            {copy.catalogLabel}
          </Link>
        </footer>
      </div>
    </div>
  );
}
