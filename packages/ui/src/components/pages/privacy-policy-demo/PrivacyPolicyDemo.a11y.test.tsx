import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoPageA11yViolations } from "../../../../../../tests/a11y/axe";
import { PrivacyPolicyDemo } from "./PrivacyPolicyDemo";

function focusable(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea",
    ),
  ].filter((element) => !element.hasAttribute("disabled"));
}

test("the spanish privacy policy has one main, a skip link, and no page violations", async () => {
  document.title = "Política de privacidad";
  document.documentElement.lang = "es";
  const html = renderToStaticMarkup(<PrivacyPolicyDemo />);
  document.body.innerHTML = html;
  const skip = document.querySelector<HTMLElement>('a[href="#content"]');
  expect(skip?.textContent).toBe("Saltar al contenido");
  expect(focusable()[0]).toBe(skip);
  skip?.focus();
  expect(document.activeElement).toBe(skip);
  const main = document.getElementById("content");
  expect(main?.tagName).toBe("MAIN");
  expect(document.querySelectorAll("h1").length).toBe(1);
  const toc = document.querySelector('nav[data-slot="legal-page-shell-toc"]');
  expect(toc?.getAttribute("aria-label")).toBe("Contenido de la página");
  expect(document.querySelector("header")).toBeTruthy();
  expect(document.querySelector("footer")?.getAttribute("role")).toBe(
    "contentinfo",
  );
  await expectNoPageA11yViolations(html);
});

test("the english privacy policy has no page accessibility violations", async () => {
  document.title = "Privacy policy";
  document.documentElement.lang = "en";
  const html = renderToStaticMarkup(<PrivacyPolicyDemo locale="en" />);
  await expectNoPageA11yViolations(html);
});
