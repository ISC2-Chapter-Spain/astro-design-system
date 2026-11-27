import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { PromoBar } from "./PromoBar";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Promo bar did not render.");
  }
  return element as HTMLElement;
}

const registration = {
  label: "Registration",
  message: "Registration for the Madrid meeting is open.",
  linkLabel: "Details",
  href: "/events/madrid",
  actionLabel: "Register",
};

test("a named strip can focus its link and its action and has no axe violations", async () => {
  const bar = mount(<PromoBar {...registration} />);
  const link = bar.querySelector("a");
  const button = bar.querySelector("button");
  expect(bar.getAttribute("role")).toBe("region");
  expect(bar.getAttribute("aria-label")).toBe(registration.label);
  expect(link?.textContent).toBe(registration.linkLabel);
  expect(link?.getAttribute("href")).toBe(registration.href);
  expect(link?.className).toContain("focus-visible:ring-ring");
  expect(button?.textContent).toBe(registration.actionLabel);
  expect(button?.getAttribute("type")).toBe("button");
  expect(button?.className).toContain("focus-visible:ring-ring");
  link?.focus();
  expect(document.activeElement).toBe(link);
  button?.focus();
  expect(document.activeElement).toBe(button);
  await expectNoA11yViolations(bar.outerHTML);
});

test("the register action reports its click", () => {
  const clicks: string[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <PromoBar
        {...registration}
        onAction={() => {
          clicks.push("Register");
        }}
      />,
    );
  });
  const button = host.querySelector("button");
  if (!button) {
    throw new Error("Promo bar did not render.");
  }
  flushSync(() => {
    button.click();
  });
  expect(clicks).toEqual(["Register"]);
  root.unmount();
});

test("a link with no name is reported", async () => {
  mount(<PromoBar {...registration} linkLabel="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});

test("an action with no name is reported", async () => {
  mount(<PromoBar {...registration} actionLabel="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});
