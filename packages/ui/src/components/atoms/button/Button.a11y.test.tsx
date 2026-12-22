import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Button } from "./Button";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Button did not render.");
  }
  return element as HTMLElement;
}

test("a named button has a role, a name, and no axe violations", async () => {
  const button = mount(<Button>Save</Button>);
  expect(button.tagName).toBe("BUTTON");
  expect(button.textContent).toBe("Save");
  expect(button.getAttribute("data-slot")).toBe("button");
  expect(button.className).toContain("focus-visible:ring-ring");
  button.focus();
  expect(document.activeElement).toBe(button);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("a button with no accessible name is reported", async () => {
  mount(<Button />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a disabled button stays disabled and is not focused", async () => {
  const button = mount(<Button disabled>Save</Button>) as HTMLButtonElement;
  expect(button.disabled).toBe(true);
  button.focus();
  expect(document.activeElement).not.toBe(button);
  await expectNoA11yViolations(button.outerHTML);
});

test("asChild keeps the link role and name", async () => {
  const link = mount(
    <Button asChild>
      <a href="/ds">Catalog</a>
    </Button>,
  );
  expect(link.tagName).toBe("A");
  expect(link.getAttribute("href")).toBe("/ds");
  expect(link.textContent).toBe("Catalog");
  expect(link.className).toContain("focus-visible:ring-ring");
  link.focus();
  expect(document.activeElement).toBe(link);
  await expectNoA11yViolations(link.outerHTML);
});

test("the site header menu trigger has no axe violations closed and open", async () => {
  const root = mount(
    <div>
      <Button
        variant="siteHeaderMenuTrigger"
        aria-expanded="false"
        aria-controls="site-header-menu-certification"
      >
        Certification
      </Button>
      <Button
        variant="siteHeaderMenuTrigger"
        aria-expanded="true"
        aria-controls="site-header-menu-certification"
      >
        Certification
      </Button>
      <div id="site-header-menu-certification" hidden />
    </div>,
  );
  const [closed, open] = [...root.querySelectorAll("button")];
  if (!closed || !open) {
    throw new Error("Menu trigger did not render two buttons.");
  }
  expect(closed.getAttribute("type")).toBe("button");
  expect(closed.textContent).toBe("Certification");
  expect(closed.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  closed.focus();
  expect(document.activeElement).toBe(closed);
  expect(open.getAttribute("aria-expanded")).toBe("true");
  expect(open.getAttribute("aria-controls")).toBe(
    "site-header-menu-certification",
  );
  expect(open.textContent).toBe("Certification");
  await expectNoA11yViolations(root.outerHTML);
});
