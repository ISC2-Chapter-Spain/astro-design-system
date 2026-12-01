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
import { LinkedInPostSingleImage } from "./LinkedInPostSingleImage";

const imageSrc = "https://www.isc2chapter-spain.com/meetup.png";
const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.querySelector<HTMLElement>(
    '[data-slot="linked-in-post-single-image"]',
  );
  if (!element) {
    throw new Error("LinkedInPostSingleImage did not render.");
  }
  return element;
}

test("named media and logo have no axe violations", async () => {
  const root = mount(
    <LinkedInPostSingleImage
      homeHref="https://www.isc2chapter-spain.com"
      imageSrc={imageSrc}
      imageAlt="Chapter meetup in Madrid"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      title="Próximo encuentro"
      description="Únete al siguiente evento del capítulo en Madrid."
    />,
  );
  expect(root.getAttribute("data-slot")).toBe("linked-in-post-single-image");
  expect(
    root.querySelector('[data-slot="linked-in-post-shell"]'),
  ).not.toBeNull();
  const images = root.querySelectorAll("img");
  expect(images.length).toBe(2);
  expect(images[0]?.getAttribute("alt")).toBe("Chapter meetup in Madrid");
  expect(images[1]?.getAttribute("alt")).toBe(logoAlt);
  const home = root.querySelector(
    '[data-slot="linked-in-post-single-image-home"]',
  );
  home?.focus();
  expect(document.activeElement).toBe(home);
  await expectNoA11yViolations(root.outerHTML);
});

test("a logo with no accessible name is reported", async () => {
  mount(
    <LinkedInPostSingleImage
      homeHref="https://www.isc2chapter-spain.com"
      imageSrc={imageSrc}
      imageAlt="Chapter meetup"
      logoSrc={logoSrc}
      logoAlt=""
      title="Next meetup"
    />,
  );
  const logo = document.querySelector(
    '[data-slot="linked-in-post-single-image-logo"]',
  );
  expect(logo?.getAttribute("alt")).toBe("");
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
