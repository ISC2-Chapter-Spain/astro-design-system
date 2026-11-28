import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { HeroBanner } from "./HeroBanner";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Hero banner did not render.");
  }
  return element as HTMLElement;
}

const chapter = {
  id: "hero",
  title: "Capítulo de España",
  description: "Formación y comunidad.",
  actionLabel: "Ver eventos",
  secondaryLabel: "Contacto",
};

test("a named banner can receive focus and has no axe violations", async () => {
  const banner = mount(<HeroBanner {...chapter} />);
  expect(banner.tagName).toBe("SECTION");
  expect(banner.getAttribute("aria-labelledby")).toBe("hero");
  const title = banner.querySelector("h1");
  expect(title?.id).toBe("hero");
  expect(title?.textContent).toBe("Capítulo de España");
  const action = [...banner.querySelectorAll("button")].find((button) =>
    button.textContent?.includes("Ver eventos"),
  );
  action?.focus();
  expect(document.activeElement).toBe(action);
  await expectNoA11yViolations(banner.outerHTML);
});

test("an action with no accessible name is reported", async () => {
  mount(<HeroBanner {...chapter} actionLabel="" secondaryLabel={undefined} />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("the actions report which control was pressed", () => {
  const onAction = vi.fn();
  const onSecondary = vi.fn();
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <HeroBanner {...chapter} onAction={onAction} onSecondary={onSecondary} />,
    );
  });
  const buttons = [...host.querySelectorAll("button")];
  const action = buttons.find((button) =>
    button.textContent?.includes("Ver eventos"),
  );
  const secondary = buttons.find((button) =>
    button.textContent?.includes("Contacto"),
  );
  flushSync(() => {
    action?.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  expect(onAction).toHaveBeenCalledOnce();
  flushSync(() => {
    secondary?.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  expect(onSecondary).toHaveBeenCalledOnce();
  root.unmount();
});
