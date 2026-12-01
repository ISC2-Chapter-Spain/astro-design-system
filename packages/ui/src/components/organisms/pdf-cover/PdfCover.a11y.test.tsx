import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { PdfCover } from "./PdfCover";

const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.querySelector<HTMLElement>(
    '[data-slot="pdf-cover"]',
  );
  if (!element) {
    throw new Error("PdfCover did not render.");
  }
  return element;
}

test("named logo and cover title have no axe violations", async () => {
  const root = mount(
    <PdfCover
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      title="Informe anual"
      subtitle="Capítulo de España"
      date="2026"
    />,
  );
  expect(root.getAttribute("data-slot")).toBe("pdf-cover");
  expect(root.querySelector('[data-slot="pdf-document-shell"]')).not.toBeNull();
  expect(root.querySelectorAll("h1").length).toBe(1);
  const logo = root.querySelector('[data-slot="pdf-cover-logo"]');
  expect(logo?.getAttribute("alt")).toBe(logoAlt);
  const home = root.querySelector('[data-slot="pdf-cover-home"]');
  home?.focus();
  expect(document.activeElement).toBe(home);
  await expectNoA11yViolations(root.outerHTML);
});

test("a logo with no accessible name is reported", async () => {
  mount(
    <PdfCover
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt=""
      title="Annual report"
      subtitle="ISC2 Chapter Spain"
    />,
  );
  const logo = document.querySelector('[data-slot="pdf-cover-logo"]');
  expect(logo?.getAttribute("alt")).toBe("");
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
