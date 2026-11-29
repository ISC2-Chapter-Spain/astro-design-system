import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoPageA11yViolations } from "../../../../../../tests/a11y/axe";
import { DocsCatalogIndex } from "./DocsCatalogIndex";

function focusable(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea",
    ),
  ].filter((element) => !element.hasAttribute("disabled"));
}

test("the spanish catalog index has one main, a skip link, and no page violations", async () => {
  document.title = "Catálogo";
  document.documentElement.lang = "es";
  const html = renderToStaticMarkup(<DocsCatalogIndex />);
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
  expect(document.querySelectorAll("nav").length).toBeGreaterThan(1);
  await expectNoPageA11yViolations(html);
});

test("the english catalog index has no page accessibility violations", async () => {
  document.title = "Catalog";
  document.documentElement.lang = "en";
  const html = renderToStaticMarkup(<DocsCatalogIndex locale="en" />);
  await expectNoPageA11yViolations(html);
});
