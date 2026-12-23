import { Fragment, type ReactNode } from "react";
import {
  chapterMarkLogoSrc,
  chapterSpainLockupLogoSrc,
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { Image } from "../../atoms/image";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteFooter } from "../../organisms/site-footer";
import { SiteHeader } from "../../organisms/site-header";
import { InsightsArticleShell } from "../../templates/insights-article-shell";
import {
  type InsightsArticleDemoBlock,
  type InsightsArticleDemoLocale,
  insightsArticleDemoCopy,
} from "./copy";

export type InsightsArticleDemoProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: InsightsArticleDemoLocale;
};

function renderBlock(block: InsightsArticleDemoBlock, key: string): ReactNode {
  switch (block.kind) {
    case "paragraph":
      return <p key={key}>{block.text}</p>;
    case "subheading":
      return <h3 key={key}>{block.text}</h3>;
    case "list":
      return block.ordered ? (
        <ol key={key}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      ) : (
        <ul key={key}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote key={key}>
          <p>{block.text}</p>
          <p>{block.attribution}</p>
        </blockquote>
      );
    case "link":
      return (
        <p key={key}>
          {block.text} <Link href={block.linkHref}>{block.linkLabel}</Link>
          {block.closing}
        </p>
      );
    case "image":
      return (
        <figure key={key}>
          <Image src={chapterMarkLogoSrc} alt={block.alt} />
          <figcaption>{block.caption}</figcaption>
        </figure>
      );
    case "code":
      return (
        <pre key={key}>
          <code>{block.text}</code>
        </pre>
      );
  }
}

/**
 * Composes one chapter article from the fixture copy: header, article shell with
 * the cover and the body blocks inside Prose, and the footer.
 * The images use the package brand assets because the package ships no article imagery.
 */
export function InsightsArticleDemo({
  locale = "es",
}: InsightsArticleDemoProps) {
  const copy = insightsArticleDemoCopy[locale];
  if (!copy) {
    throw new Error(`InsightsArticleDemo locale ${locale} is not supported.`);
  }
  const article = copy.article;
  const body = (
    <Fragment key="body">
      {article.sections.map((section) => (
        <Fragment key={section.heading}>
          <h2>{section.heading}</h2>
          {section.blocks.map((block, index) =>
            renderBlock(block, `${section.heading}-${index}`),
          )}
        </Fragment>
      ))}
    </Fragment>
  );

  return (
    <InsightsArticleShell
      id="insights-article-page"
      title={article.title}
      category={article.category}
      author={article.author}
      date={article.date}
      readingTime={article.readingTime}
      cover={{
        src: chapterSpainLockupLogoSrc,
        alt: article.coverAlt,
      }}
      previous={article.previous}
      next={article.next}
      navLabel={article.navLabel}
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
    >
      {body}
    </InsightsArticleShell>
  );
}
