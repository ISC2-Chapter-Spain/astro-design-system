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

const copy: Record<Locale, { open: string }> = {
  es: { open: "Abrir búsqueda" },
  en: { open: "Open search" },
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

function panels(host: ParentNode): HTMLElement[] {
  return [
    ...host.querySelectorAll<HTMLElement>('[data-slot="site-header-menu"]'),
  ];
}

for (const page of pages) {
  for (const locale of ["es", "en"] as const) {
    test(`${page.name} opens one header panel at a time in ${locale}`, () => {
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

      const openers = [
        ...host.querySelectorAll<HTMLButtonElement>(
          '[data-slot="site-header-menu-trigger"]',
        ),
      ];
      expect(openers.length).toBeGreaterThan(0);
      const search = control<HTMLButtonElement>(
        host,
        "site-header-utility-search",
      );
      const searchPanel = control<HTMLElement>(host, "site-search");
      expect(search.getAttribute("aria-label")).toBe(copy[locale].open);
      expect(search.getAttribute("aria-expanded")).toBe("false");
      expect(searchPanel.hidden).toBe(true);
      for (const panel of panels(host)) {
        expect(panel.hidden).toBe(true);
      }

      flushSync(() => {
        search.click();
      });
      expect(search.getAttribute("aria-expanded")).toBe("true");
      expect(searchPanel.hidden).toBe(false);

      const first = openers[0];
      const firstName = first.textContent ?? "";
      flushSync(() => {
        first.click();
      });
      expect(search.getAttribute("aria-expanded")).toBe("false");
      expect(searchPanel.hidden).toBe(true);
      expect(first.getAttribute("aria-expanded")).toBe("true");
      const firstPanel = panels(host).find(
        (panel) => panel.getAttribute("aria-label") === firstName,
      );
      expect(firstPanel?.hidden).toBe(false);
      expect(
        panels(host)
          .filter((panel) => !panel.hidden)
          .map((panel) => panel.getAttribute("aria-label")),
      ).toEqual([firstName]);

      const second = openers[1];
      if (second) {
        const secondName = second.textContent ?? "";
        flushSync(() => {
          second.click();
        });
        expect(first.getAttribute("aria-expanded")).toBe("false");
        expect(second.getAttribute("aria-expanded")).toBe("true");
        expect(
          panels(host)
            .filter((panel) => !panel.hidden)
            .map((panel) => panel.getAttribute("aria-label")),
        ).toEqual([secondName]);
        flushSync(() => {
          second.click();
        });
        expect(second.getAttribute("aria-expanded")).toBe("false");
      } else {
        flushSync(() => {
          first.click();
        });
        expect(first.getAttribute("aria-expanded")).toBe("false");
      }
      expect(panels(host).filter((panel) => !panel.hidden)).toEqual([]);

      flushSync(() => {
        search.click();
      });
      expect(searchPanel.hidden).toBe(false);
      expect(search.getAttribute("aria-expanded")).toBe("true");
      root.unmount();
      host.remove();
    });
  }
}
