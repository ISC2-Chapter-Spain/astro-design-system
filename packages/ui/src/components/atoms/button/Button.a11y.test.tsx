import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Button } from "./Button";

async function renderButton(node: React.ReactNode): Promise<{
  container: HTMLDivElement;
  root: Root;
}> {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(node);
  });
  return { container, root };
}

async function cleanup(container: HTMLDivElement, root: Root) {
  await act(async () => {
    root.unmount();
  });
  container.remove();
}

test("a named button has a role, a name, and no axe violations", async () => {
  const { container, root } = await renderButton(<Button>Save</Button>);
  const button = container.querySelector("button");
  expect(button).not.toBeNull();
  expect(button?.textContent).toBe("Save");
  expect(button?.getAttribute("data-slot")).toBe("button");
  await expectNoA11yViolations(container.innerHTML);
  button?.focus();
  expect(document.activeElement).toBe(button);
  expect(button?.className).toContain("focus-visible:ring-ring");
  await cleanup(container, root);
});

test("a button with no accessible name is reported", async () => {
  const { container, root } = await renderButton(<Button />);
  const violations = await axeViolations(container.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
  await cleanup(container, root);
});

test("a disabled button stays disabled and is not focused", async () => {
  const { container, root } = await renderButton(
    <Button disabled>Save</Button>,
  );
  const button = container.querySelector("button");
  expect(button?.disabled).toBe(true);
  button?.focus();
  expect(document.activeElement).not.toBe(button);
  await expectNoA11yViolations(container.innerHTML);
  await cleanup(container, root);
});

test("asChild keeps the link role and name", async () => {
  const { container, root } = await renderButton(
    <Button asChild>
      <a href="/ds">Catalog</a>
    </Button>,
  );
  const link = container.querySelector("a");
  expect(link?.getAttribute("href")).toBe("/ds");
  expect(link?.textContent).toBe("Catalog");
  expect(container.querySelector("button")).toBeNull();
  await expectNoA11yViolations(container.innerHTML);
  link?.focus();
  expect(document.activeElement).toBe(link);
  await cleanup(container, root);
});
