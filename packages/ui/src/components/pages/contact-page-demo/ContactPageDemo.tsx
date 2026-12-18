import { useState } from "react";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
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
          homeHref={copy.homeHref}
          wordmark={copy.wordmark}
          skipLabel={copy.skipLabel}
          skipHref="#content"
          navLabel={copy.navLabel}
          items={copy.items}
          searchLabel={copy.searchLabel}
          searchCloseLabel={copy.searchCloseLabel}
          searchTriggerLabel={copy.utility.searchLabel}
          searchSubmitLabel={copy.searchSubmitLabel}
          searchPlaceholder={copy.searchPlaceholder}
          searchGuidance={copy.searchGuidance}
          menuLabel={copy.menuLabel}
          menuTitle={copy.menuTitle}
          utility={copy.utility}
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
