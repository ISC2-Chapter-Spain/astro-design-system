import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { HeroBanner } from "./HeroBanner";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.querySelector('[data-slot="hero-banner"]');
  if (!element) {
    throw new Error("Hero banner did not render.");
  }
  return element as HTMLElement;
}

const masthead = {
  id: "exam-hero",
  title: "Register for Your Certification Exam",
  imageSrc: "https://placehold.org/700x700/0a0a0a/ffffff?text=Hero",
  imageAlt: "Three happy guys looking at a monitor",
};

test("a masthead is labelled by its h1 and has no axe violations", async () => {
  const banner = mount(<HeroBanner {...masthead} />);
  expect(banner.tagName).toBe("SECTION");
  expect(banner.getAttribute("aria-labelledby")).toBe("exam-hero");
  const heading = banner.querySelector("h1");
  expect(heading?.id).toBe("exam-hero");
  expect(heading?.textContent).toBe("Register for Your Certification Exam");
  expect(banner.querySelectorAll("h1,h2,h3,h4,h5,h6")).toHaveLength(1);
  await expectNoA11yViolations(banner.outerHTML);
});

test("names the image from imageAlt", async () => {
  const banner = mount(<HeroBanner {...masthead} />);
  const image = banner.querySelector("img");
  expect(image?.getAttribute("alt")).toBe(
    "Three happy guys looking at a monitor",
  );
  await expectNoA11yViolations(banner.outerHTML);
});

test("a decorative image has no accessible name and no image-alt violation", async () => {
  const banner = mount(<HeroBanner {...masthead} imageAlt="" />);
  const image = banner.querySelector("img");
  expect(image?.getAttribute("alt")).toBe("");
  expect(image?.getAttribute("aria-label")).toBeNull();
  expect(image?.getAttribute("aria-labelledby")).toBeNull();
  await expectNoA11yViolations(banner.outerHTML);
  const violations = await axeViolations(banner.outerHTML);
  expect(violations.map((violation) => violation.id)).not.toContain(
    "image-alt",
  );
});
