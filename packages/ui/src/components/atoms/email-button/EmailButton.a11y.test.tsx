import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { EmailButton } from "./EmailButton";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("EmailButton did not render.");
  }
  return element as HTMLElement;
}

test("a named email button link can receive focus and has no axe violations", async () => {
  const table = mount(
    <EmailButton href="https://www.isc2chapter-spain.com/ds">
      Ver el evento
    </EmailButton>,
  );
  expect(table.tagName).toBe("TABLE");
  expect(table.getAttribute("role")).toBe("presentation");
  expect(table.getAttribute("data-slot")).toBe("email-button");
  const link = table.querySelector("a");
  expect(link?.textContent).toBe("Ver el evento");
  expect(link?.getAttribute("href")).toBe(
    "https://www.isc2chapter-spain.com/ds",
  );
  link?.focus();
  expect(document.activeElement).toBe(link);
  await expectNoA11yViolations(table.outerHTML);
});

test("an email button with no accessible name is reported", async () => {
  mount(
    <EmailButton href="https://www.isc2chapter-spain.com/ds">{""}</EmailButton>,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
