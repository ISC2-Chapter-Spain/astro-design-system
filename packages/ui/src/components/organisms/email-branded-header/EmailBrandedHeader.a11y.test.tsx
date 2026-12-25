import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { EmailBrandedHeader } from "./EmailBrandedHeader";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.querySelector<HTMLElement>(
    '[data-slot="email-branded-header"]',
  );
  if (!element) {
    throw new Error("EmailBrandedHeader did not render.");
  }
  return element;
}

test("a named logo can receive focus and has no axe violations", async () => {
  const table = mount(<EmailBrandedHeader title="Boletín" />);
  expect(table.tagName).toBe("TABLE");
  expect(table.getAttribute("role")).toBe("presentation");
  expect(table.getAttribute("data-slot")).toBe("email-branded-header");
  const link = table.querySelector("a");
  const image = table.querySelector("img");
  expect(image?.getAttribute("alt")).toBe("ISC2 Chapter Spain");
  expect(link?.getAttribute("href")).toBe("https://www.isc2chapter-spain.com");
  link?.focus();
  expect(document.activeElement).toBe(link);
  await expectNoA11yViolations(table.outerHTML);
});

test("the fixed logo alt names the image and the link keeps the chapter home", async () => {
  const table = mount(<EmailBrandedHeader />);
  expect(table.querySelector("img")?.getAttribute("alt")).toBe(
    "ISC2 Chapter Spain",
  );
  expect(table.querySelector("a")?.getAttribute("href")).toBe(
    "https://www.isc2chapter-spain.com",
  );
  await expectNoA11yViolations(table.outerHTML);
});
