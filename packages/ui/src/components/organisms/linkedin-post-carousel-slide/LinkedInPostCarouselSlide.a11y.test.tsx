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
import { LinkedInPostCarouselSlide } from "./LinkedInPostCarouselSlide";

const imageSrc = "https://www.isc2chapter-spain.com/slide.png";
const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.querySelector<HTMLElement>(
    '[data-slot="linked-in-post-carousel-slide"]',
  );
  if (!element) {
    throw new Error("LinkedInPostCarouselSlide did not render.");
  }
  return element;
}

test("named media and logo have no axe violations", async () => {
  const root = mount(
    <LinkedInPostCarouselSlide
      homeHref="https://www.isc2chapter-spain.com"
      imageSrc={imageSrc}
      imageAlt="Chapter meetup slide"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      slideLabel="1 / 3"
      title="Próximo encuentro"
      description="Únete al siguiente evento del capítulo en Madrid."
    />,
  );
  expect(root.getAttribute("data-slot")).toBe("linked-in-post-carousel-slide");
  expect(
    root.querySelector('[data-slot="linked-in-post-shell"]'),
  ).not.toBeNull();
  const images = root.querySelectorAll("img");
  expect(images.length).toBe(2);
  expect(images[0]?.getAttribute("alt")).toBe("Chapter meetup slide");
  expect(images[1]?.getAttribute("alt")).toBe(logoAlt);
  const home = root.querySelector(
    '[data-slot="linked-in-post-carousel-slide-home"]',
  );
  home?.focus();
  expect(document.activeElement).toBe(home);
  await expectNoA11yViolations(root.outerHTML);
});

test("a logo with no accessible name is reported", async () => {
  mount(
    <LinkedInPostCarouselSlide
      homeHref="https://www.isc2chapter-spain.com"
      imageSrc={imageSrc}
      imageAlt="Chapter meetup slide"
      logoSrc={logoSrc}
      logoAlt=""
      slideLabel="1 / 3"
      title="Next meetup"
    />,
  );
  const logo = document.querySelector(
    '[data-slot="linked-in-post-carousel-slide-logo"]',
  );
  expect(logo?.getAttribute("alt")).toBe("");
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
