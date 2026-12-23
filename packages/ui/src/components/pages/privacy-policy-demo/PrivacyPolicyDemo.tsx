import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteFooter } from "../../organisms/site-footer";
import { SiteHeader } from "../../organisms/site-header";
import { LegalPageShell } from "../../templates/legal-page-shell";
import {
  type PrivacyPolicyDemoBlock,
  type PrivacyPolicyDemoLocale,
  privacyPolicyDemoCopy,
} from "./copy";

export type PrivacyPolicyDemoProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: PrivacyPolicyDemoLocale;
};

function renderBlock(block: PrivacyPolicyDemoBlock, index: number) {
  if (block.kind === "list") {
    return (
      <ul key={index}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.kind === "link") {
    return (
      <p key={index}>
        {block.text}
        <Link href={block.linkHref}>{block.linkLabel}</Link>
        {block.closing}
      </p>
    );
  }
  return <p key={index}>{block.text}</p>;
}

/**
 * Composes a privacy policy page from the fixture copy.
 * The table of contents and the headings share one list, so both stay in sync.
 */
export function PrivacyPolicyDemo({ locale = "es" }: PrivacyPolicyDemoProps) {
  const copy = privacyPolicyDemoCopy[locale];
  if (!copy) {
    throw new Error(`PrivacyPolicyDemo locale ${locale} is not supported.`);
  }
  const sections = copy.sections.map((section) => ({
    id: section.id,
    label: section.heading,
  }));

  return (
    <LegalPageShell
      id="privacy-page"
      title={copy.title}
      updatedLabel={copy.updatedLabel}
      updatedDate={copy.updatedDate}
      tocLabel={copy.tocLabel}
      sections={sections}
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
      {copy.sections.map((section) => (
        <section key={section.id}>
          <h2 id={section.id}>{section.heading}</h2>
          {section.blocks.map((block, index) => renderBlock(block, index))}
        </section>
      ))}
    </LegalPageShell>
  );
}
