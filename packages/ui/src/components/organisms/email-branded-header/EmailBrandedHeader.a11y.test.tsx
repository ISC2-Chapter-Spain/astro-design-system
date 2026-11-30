import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { EmailBrandedHeader } from "./EmailBrandedHeader";

const logoSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='32'%3E%3Crect width='120' height='32' fill='%23000000'/%3E%3C/svg%3E";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("EmailBrandedHeader did not render.");
  }
  return element as HTMLElement;
}

test("a named logo can receive focus and has no axe violations", async () => {
  const table = mount(
    <EmailBrandedHeader
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt="ISC2 Chapter Spain"
      title="Boletín"
    />,
  );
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

test("a logo with no accessible name is reported", async () => {
  mount(
    <EmailBrandedHeader
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt=""
    />,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("image-alt");
});
