// @vitest-environment jsdom
import type { ReactElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { expect, test } from "vitest";
import { CertificationQuizDemo } from "../../packages/ui/src/components/pages/certification-quiz-demo";
import { ContactPageDemo } from "../../packages/ui/src/components/pages/contact-page-demo";
import { DocsCatalogIndex } from "../../packages/ui/src/components/pages/docs-catalog-index";
import { HomeDemo } from "../../packages/ui/src/components/pages/home-demo";
import { InsightsArticleDemo } from "../../packages/ui/src/components/pages/insights-article-demo";
import { InsightsIndexDemo } from "../../packages/ui/src/components/pages/insights-index-demo";
import { LinkedInPostGallery } from "../../packages/ui/src/components/pages/linkedin-post-gallery";
import { PdfSampleDocument } from "../../packages/ui/src/components/pages/pdf-sample-document";
import { PrivacyPolicyDemo } from "../../packages/ui/src/components/pages/privacy-policy-demo";

type Locale = "es" | "en";

const copy: Record<Locale, { open: string; close: string }> = {
  es: { open: "Abrir búsqueda", close: "Cerrar búsqueda" },
  en: { open: "Open search", close: "Close search" },
};

const pages: { name: string; render: (locale: Locale) => ReactElement }[] = [
  {
    name: "CertificationQuizDemo",
    render: (locale) => <CertificationQuizDemo locale={locale} />,
  },
  {
    name: "ContactPageDemo",
    render: (locale) => <ContactPageDemo locale={locale} />,
  },
  {
    name: "DocsCatalogIndex",
    render: (locale) => <DocsCatalogIndex locale={locale} />,
  },
  { name: "HomeDemo", render: (locale) => <HomeDemo locale={locale} /> },
  {
    name: "InsightsArticleDemo",
    render: (locale) => <InsightsArticleDemo locale={locale} />,
  },
  {
    name: "InsightsIndexDemo",
    render: (locale) => <InsightsIndexDemo locale={locale} />,
  },
  {
    name: "LinkedInPostGallery",
    render: (locale) => <LinkedInPostGallery locale={locale} />,
  },
  {
    name: "PdfSampleDocument",
    render: (locale) => <PdfSampleDocument locale={locale} />,
  },
  {
    name: "PrivacyPolicyDemo",
    render: (locale) => <PrivacyPolicyDemo locale={locale} />,
  },
];

function control<T extends HTMLElement>(root: ParentNode, slot: string): T {
  const node = root.querySelector<T>(`[data-slot="${slot}"]`);
  if (!node) {
    throw new Error(`The page did not render ${slot}.`);
  }
  return node;
}

for (const page of pages) {
  for (const locale of ["es", "en"] as const) {
    test(`${page.name} closes the search with its own copy in ${locale}`, () => {
      class ResizeObserverStub {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
      globalThis.ResizeObserver = ResizeObserverStub;
      const host = document.createElement("div");
      document.body.append(host);
      const root = createRoot(host);
      flushSync(() => {
        root.render(page.render(locale));
      });
      const opener = control<HTMLButtonElement>(
        host,
        "site-header-utility-search",
      );
      expect(opener.getAttribute("aria-label")).toBe(copy[locale].open);
      flushSync(() => {
        opener.click();
      });
      const panel = control<HTMLElement>(host, "site-header-search");
      const close = control<HTMLButtonElement>(
        panel,
        "site-header-search-close",
      );
      expect(close.textContent).toBe(copy[locale].close);
      const header = control<HTMLElement>(host, "site-header");
      expect(header.textContent).not.toContain(copy[locale].open);
      expect(header.contains(opener)).toBe(true);
      expect(opener.getAttribute("aria-label")).toBe(copy[locale].open);
      const cardTrigger = control<HTMLButtonElement>(
        host,
        "site-header-search-trigger",
      );
      expect(cardTrigger.getAttribute("aria-expanded")).toBe("true");
      expect(cardTrigger.getAttribute("aria-label")).toBe(copy[locale].open);
      root.unmount();
      host.remove();
    });
  }
}
