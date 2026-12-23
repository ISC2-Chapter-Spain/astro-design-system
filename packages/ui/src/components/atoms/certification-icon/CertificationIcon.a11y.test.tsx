import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { CertificationIcon } from "./CertificationIcon";
import { certificationIconIds } from "./types";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("CertificationIcon did not render.");
  }
  return element as HTMLElement;
}

test("the icon is decorative, unfocusable and has no axe violations", async () => {
  const icon = mount(<CertificationIcon certification="cissp" />);
  expect(icon.tagName.toLowerCase()).toBe("svg");
  expect(icon.getAttribute("aria-hidden")).toBe("true");
  expect(icon.getAttribute("focusable")).toBe("false");
  expect(icon.getAttribute("role")).toBeNull();
  expect(icon.querySelector("title")).toBeNull();
  icon.focus();
  expect(document.activeElement).not.toBe(icon);
  await expectNoA11yViolations(icon.outerHTML);
});

test("all nine variants pass axe beside the certification name", async () => {
  const markup = certificationIconIds
    .map(
      (id) =>
        `<p>${id.toUpperCase()} ${renderToStaticMarkup(<CertificationIcon certification={id} />)}</p>`,
    )
    .join("");
  document.body.innerHTML = `<main>${markup}</main>`;
  await expectNoA11yViolations(document.body.innerHTML);
});
