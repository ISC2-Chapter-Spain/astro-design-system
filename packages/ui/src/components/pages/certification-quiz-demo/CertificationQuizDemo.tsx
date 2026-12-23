import { useState } from "react";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import type { CertificationInterestAnswer } from "../../organisms/certification-interest-quiz";
import { CertificationInterestQuiz } from "../../organisms/certification-interest-quiz";
import { SiteFooter } from "../../organisms/site-footer";
import { SiteHeader } from "../../organisms/site-header";
import { MarketingPageShell } from "../../templates/marketing-page-shell";
import {
  type CertificationQuizDemoLocale,
  certificationQuizDemoCopy,
  certificationQuizDemoNotice,
} from "./copy";

export type CertificationQuizDemoProps = {
  /** Fixture language. Spanish is the chapter default. */
  locale?: CertificationQuizDemoLocale;
};

/**
 * Composes the certification quiz and keeps the answers in the browser.
 * The questions are a sample. The page does not store them.
 */
export function CertificationQuizDemo({
  locale = "es",
}: CertificationQuizDemoProps) {
  const copy = certificationQuizDemoCopy[locale];
  const [notice, setNotice] = useState("");
  if (!copy) {
    throw new Error(`CertificationQuizDemo locale ${locale} is not supported.`);
  }

  function handleComplete(answers: readonly CertificationInterestAnswer[]) {
    setNotice(certificationQuizDemoNotice(copy.recorded, answers));
  }

  return (
    <MarketingPageShell
      id="quiz-page"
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
          <CertificationInterestQuiz
            id="quiz"
            title={copy.quizTitle}
            steps={copy.steps}
            actionLabel={copy.actionLabel}
            finishLabel={copy.finishLabel}
            progressLabel={copy.progressLabel}
            resultTitle={copy.resultTitle}
            resultText={copy.resultText}
            onComplete={handleComplete}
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
