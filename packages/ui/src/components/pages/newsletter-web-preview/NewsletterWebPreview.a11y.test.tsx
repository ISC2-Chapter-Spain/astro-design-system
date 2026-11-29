import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoPageA11yViolations } from "../../../../../../tests/a11y/axe";
import { NewsletterWebPreview } from "./NewsletterWebPreview";

function focusable(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea",
    ),
  ].filter((element) => !element.hasAttribute("disabled"));
}

test("the spanish newsletter preview has one main, a skip link, and no page violations", async () => {
  document.title = "Boletín";
  document.documentElement.lang = "es";
  const html = renderToStaticMarkup(<NewsletterWebPreview />);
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
  await expectNoPageA11yViolations(html);
});

test("the english newsletter preview has no page accessibility violations", async () => {
  document.title = "Newsletter";
  document.documentElement.lang = "en";
  const html = renderToStaticMarkup(<NewsletterWebPreview locale="en" />);
  await expectNoPageA11yViolations(html);
});
