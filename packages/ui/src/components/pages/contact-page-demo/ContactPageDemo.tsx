import { useState } from "react";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import type { ContactFormValues } from "../../organisms/contact-form";
import { ContactForm } from "../../organisms/contact-form";
import { SiteFooter } from "../../organisms/site-footer";
import { SiteHeader } from "../../organisms/site-header";
import { MarketingPageShell } from "../../templates/marketing-page-shell";
import {
  type ContactPageDemoLocale,
  contactPageDemoCopy,
  contactPageDemoNotice,
} from "./copy";

export type ContactPageDemoProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: ContactPageDemoLocale;
};

/**
 * Composes the contact page and keeps the message in the browser.
 * Spanish and English copy live in the fixtures. The page does not send the message.
 */
export function ContactPageDemo({ locale = "es" }: ContactPageDemoProps) {
  const copy = contactPageDemoCopy[locale];
  const [notice, setNotice] = useState("");
  if (!copy) {
    throw new Error(`ContactPageDemo locale ${locale} is not supported.`);
  }

  function handleSubmit(values: ContactFormValues) {
    setNotice(contactPageDemoNotice(copy.sent, values));
  }

  return (
    <MarketingPageShell
      id="contact-page"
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
        <div className="flex w-full flex-col">
          <div className="flex w-full flex-col gap-4 px-4 pt-10">
            <h1 className="font-sans text-2xl text-foreground">
              {copy.pageTitle}
            </h1>
            <p className="max-w-prose font-sans text-foreground">
              {copy.intro}
            </p>
          </div>
          <ContactForm
            id="contact"
            title={copy.formTitle}
            nameLabel={copy.nameLabel}
            emailLabel={copy.emailLabel}
            topicLabel={copy.topicLabel}
            topicPlaceholder={copy.topicPlaceholder}
            topicOptions={copy.topicOptions}
            messageLabel={copy.messageLabel}
            consentLabel={copy.consentLabel}
            submitLabel={copy.submitLabel}
            onSubmit={handleSubmit}
          />
          {notice ? (
            <p role="status" className="px-4 pb-10 font-sans text-foreground">
              {notice}
            </p>
          ) : null}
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
