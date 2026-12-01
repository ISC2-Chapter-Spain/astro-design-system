import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoPageA11yViolations } from "../../../../../../tests/a11y/axe";
import { PdfSampleDocument } from "./PdfSampleDocument";

function focusable(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea",
    ),
  ].filter((element) => !element.hasAttribute("disabled"));
}

test("the spanish pdf sample has one main, a skip link, and no page violations", async () => {
  document.title = "Documento PDF";
  document.documentElement.lang = "es";
  const html = renderToStaticMarkup(<PdfSampleDocument />);
  document.body.innerHTML = html;
  const skip = document.querySelector<HTMLElement>('a[href="#content"]');
  expect(skip?.textContent).toBe("Saltar al contenido");
  expect(focusable()[0]).toBe(skip);
  skip?.focus();
  expect(document.activeElement).toBe(skip);
  const main = document.getElementById("content");
  expect(main?.tagName).toBe("MAIN");
  expect(document.querySelectorAll("h1").length).toBeGreaterThanOrEqual(1);
  expect(document.querySelector("header")).toBeTruthy();
  expect(document.querySelector("footer")?.getAttribute("role")).toBe(
    "contentinfo",
  );
  expect(document.querySelectorAll('[data-slot="pdf-cover"]').length).toBe(1);
  expect(
    document.querySelectorAll('[data-slot="pdf-content-section"]').length,
  ).toBe(1);
  await expectNoPageA11yViolations(html);
});

test("the english pdf sample has no page accessibility violations", async () => {
  document.title = "PDF document";
  document.documentElement.lang = "en";
  const html = renderToStaticMarkup(<PdfSampleDocument locale="en" />);
  await expectNoPageA11yViolations(html);
});
