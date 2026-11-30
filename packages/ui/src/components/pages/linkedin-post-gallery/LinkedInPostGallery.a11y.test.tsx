import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoPageA11yViolations } from "../../../../../../tests/a11y/axe";
import { LinkedInPostGallery } from "./LinkedInPostGallery";

function focusable(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea",
    ),
  ].filter((element) => !element.hasAttribute("disabled"));
}

test("the spanish linkedin gallery has one main, a skip link, and no page violations", async () => {
  document.title = "Publicaciones LinkedIn";
  document.documentElement.lang = "es";
  const html = renderToStaticMarkup(<LinkedInPostGallery />);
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
  expect(
    document.querySelectorAll('[data-slot="linked-in-post-single-image"]')
      .length,
  ).toBe(1);
  expect(
    document.querySelectorAll('[data-slot="linked-in-post-carousel-slide"]')
      .length,
  ).toBe(1);
  await expectNoPageA11yViolations(html);
});

test("the english linkedin gallery has no page accessibility violations", async () => {
  document.title = "LinkedIn posts";
  document.documentElement.lang = "en";
  const html = renderToStaticMarkup(<LinkedInPostGallery locale="en" />);
  await expectNoPageA11yViolations(html);
});
