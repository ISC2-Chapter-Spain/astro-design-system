import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoPageA11yViolations } from "../../../../../../tests/a11y/axe";
import { insightsArticleDemoCopy } from "./copy";
import { InsightsArticleDemo } from "./InsightsArticleDemo";

function focusable(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea",
    ),
  ].filter((element) => !element.hasAttribute("disabled"));
}

test("the spanish article has one main, a skip link, reachable neighbour links, and no page violations", async () => {
  document.title = "Guía para preparar tu primera certificación";
  document.documentElement.lang = "es";
  const html = renderToStaticMarkup(<InsightsArticleDemo />);
  document.body.innerHTML = html;
  const skip = document.querySelector<HTMLElement>('a[href="#content"]');
  expect(skip?.textContent).toBe("Saltar al contenido");
  expect(focusable()[0]).toBe(skip);
  skip?.focus();
  expect(document.activeElement).toBe(skip);
  const main = document.getElementById("content");
  expect(main?.tagName).toBe("MAIN");
  expect(document.querySelectorAll("h1").length).toBe(1);
  expect(document.querySelector("header")).toBeTruthy();
  expect(document.querySelector("footer")?.getAttribute("role")).toBe(
    "contentinfo",
  );
  const article = insightsArticleDemoCopy.es.article;
  const nav = document.querySelector<HTMLElement>(
    'nav[data-slot="insights-article-shell-nav"]',
  );
  expect(nav?.getAttribute("aria-label")).toBe(article.navLabel);
  const links = [...(nav?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
  expect(links.length).toBe(2);
  for (const link of links) {
    expect(focusable()).toContain(link);
    link.focus();
    expect(document.activeElement).toBe(link);
  }
  await expectNoPageA11yViolations(html);
});

test("the english article has no page accessibility violations", async () => {
  document.title = "How to prepare for your first certification";
  document.documentElement.lang = "en";
  const html = renderToStaticMarkup(<InsightsArticleDemo locale="en" />);
  await expectNoPageA11yViolations(html);
});
