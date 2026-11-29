import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoPageA11yViolations } from "../../../../../../tests/a11y/axe";
import { CertificationQuizDemo } from "./CertificationQuizDemo";

function focusable(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea",
    ),
  ].filter((element) => !element.hasAttribute("disabled"));
}

test("the spanish quiz demo has one main, a skip link, and no page violations", async () => {
  document.title = "Cuestionario";
  document.documentElement.lang = "es";
  const html = renderToStaticMarkup(<CertificationQuizDemo />);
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

test("the english quiz demo has no page accessibility violations", async () => {
  document.title = "Quiz";
  document.documentElement.lang = "en";
  const html = renderToStaticMarkup(<CertificationQuizDemo locale="en" />);
  await expectNoPageA11yViolations(html);
});
