import { useState } from "react";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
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
