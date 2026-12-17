import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { CertificationHeader } from "./CertificationHeader";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.querySelector(
    '[data-slot="certification-header"]',
  );
  if (!element) {
    throw new Error("Certification header did not render.");
  }
  return element as HTMLElement;
}

const band = {
  id: "cissp-band",
  certification: "cissp",
  title: "Certified Information Systems Security Professional (CISSP)",
  description: "El estándar de referencia para profesionales con experiencia.",
  actionLabel: "Explorar la certificación",
  actionHref: "https://www.isc2.org/certifications",
} as const;

test("the band is labelled by its heading and has no axe violations", async () => {
  const region = mount(<CertificationHeader {...band} />);
  expect(region.tagName).toBe("SECTION");
  expect(region.getAttribute("aria-labelledby")).toBe("cissp-band");
  const heading = region.querySelector("h2");
  expect(heading?.id).toBe("cissp-band");
  expect(heading?.textContent).toBe(band.title);
  expect(region.querySelectorAll("h1,h2,h3,h4,h5,h6")).toHaveLength(1);
  await expectNoA11yViolations(region.outerHTML);
});

test("the action is a link named by its label", async () => {
  const region = mount(<CertificationHeader {...band} />);
  const action = region.querySelector("a");
  expect(action?.getAttribute("href")).toBe(band.actionHref);
  expect(action?.textContent).toBe(band.actionLabel);
  expect(action?.getAttribute("aria-label")).toBeNull();
  await expectNoA11yViolations(region.outerHTML);
});

test("a band without a description keeps no empty region copy", async () => {
  const { description: _omitted, ...withoutDescription } = band;
  const region = mount(<CertificationHeader {...withoutDescription} />);
  expect(region.querySelectorAll("p")).toHaveLength(0);
  await expectNoA11yViolations(region.outerHTML);
});
