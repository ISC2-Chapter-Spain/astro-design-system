import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Image } from "./Image";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Image did not render.");
  }
  return element as HTMLElement;
}

test("a photo is one img named by its alt and has no axe violations", async () => {
  const image = mount(
    <Image src="/photo.jpg" alt="Chapter meeting in Madrid" />,
  );

  expect(image.tagName).toBe("IMG");
  expect(image.getAttribute("alt")).toBe("Chapter meeting in Madrid");
  expect(image.getAttribute("role")).toBeNull();
  await expectNoA11yViolations(document.body.innerHTML);
});

test("a decorative image uses an empty alt and has no axe violations", async () => {
  const image = mount(<Image src="/ornament.png" alt="" />);

  expect(image.tagName).toBe("IMG");
  expect(image.getAttribute("alt")).toBe("");
  await expectNoA11yViolations(image.outerHTML);
});

test("an image with no alt attribute at all is reported", async () => {
  const violations = await axeViolations('<img src="/photo.jpg" />');

  expect(violations.map((violation) => violation.id)).toContain("image-alt");
});
