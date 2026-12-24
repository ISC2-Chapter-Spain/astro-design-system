import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { CartIcon } from "./CartIcon";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("CartIcon did not render.");
  }
  return element as HTMLElement;
}

test("the decorative icon has no axe violations and stays out of the tab order", async () => {
  const icon = mount(<CartIcon />);
  expect(icon.tagName).toBe("svg");
  expect(icon.getAttribute("aria-hidden")).toBe("true");
  icon.focus();
  expect(document.activeElement).not.toBe(icon);
  await expectNoA11yViolations(icon.outerHTML);
});

test("the icon inside a labelled icon button adds no violation", async () => {
  document.body.innerHTML = renderToStaticMarkup(
    <button type="button" aria-label="cart 2">
      <CartIcon />
    </button>,
  );
  const button = document.body.firstElementChild;
  if (!button) {
    throw new Error("The labelled button did not render.");
  }
  await expectNoA11yViolations(button.outerHTML);
});
