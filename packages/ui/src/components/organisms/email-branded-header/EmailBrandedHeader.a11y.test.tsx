import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { EmailBrandedHeader } from "./EmailBrandedHeader";

const logoSrc = chapterSpainLockupOnDarkLogoSrc;
const logoAlt = chapterSpainLogoAlt;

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
  const table = mount(
    <EmailBrandedHeader
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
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
  const image = document.querySelector("img");
  expect(image?.getAttribute("alt")).toBe("");
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
