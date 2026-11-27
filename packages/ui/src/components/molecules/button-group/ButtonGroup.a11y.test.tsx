import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { ButtonGroup } from "./ButtonGroup";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Button group did not render.");
  }
  return element as HTMLElement;
}

test("named actions can be focused and have no axe violations", async () => {
  const group = mount(
    <ButtonGroup
      label="Event actions"
      actions={[
        { label: "Register" },
        { label: "Details", variant: "outline" },
      ]}
    />,
  );
  const buttons = [...group.querySelectorAll("button")];
  expect(group.getAttribute("role")).toBe("group");
  expect(group.getAttribute("aria-label")).toBe("Event actions");
  expect(buttons.map((button) => button.textContent)).toEqual([
    "Register",
    "Details",
  ]);
  expect(buttons[0]?.className).toContain("focus-visible:ring-ring");
  buttons[0]?.focus();
  expect(document.activeElement).toBe(buttons[0]);
  await expectNoA11yViolations(group.outerHTML);
});

test("an action reports its click", () => {
  const clicks: string[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <ButtonGroup
        label="Event actions"
        actions={[
          {
            label: "Register",
            onClick: () => {
              clicks.push("Register");
            },
          },
        ]}
      />,
    );
  });
  const button = host.querySelector("button");
  if (!button) {
    throw new Error("Button group did not render.");
  }
  flushSync(() => {
    button.click();
  });
  expect(clicks).toEqual(["Register"]);
});

test("an action with no name is reported", async () => {
  mount(<ButtonGroup label="Event actions" actions={[{ label: "" }]} />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a disabled action stays disabled and is not focused", async () => {
  const group = mount(
    <ButtonGroup
      label="Event actions"
      actions={[{ label: "Register", disabled: true }]}
    />,
  );
  const button = group.querySelector("button") as HTMLButtonElement;
  expect(button.disabled).toBe(true);
  button.focus();
  expect(document.activeElement).not.toBe(button);
  await expectNoA11yViolations(group.outerHTML);
});
