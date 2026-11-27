import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Radio group did not render.");
  }
  return element as HTMLElement;
}

test("named radios can be focused and have no axe violations", async () => {
  const group = mount(
    <RadioGroup defaultValue="events" aria-label="Chapter">
      <RadioGroupItem value="events" aria-label="Events" />
      <RadioGroupItem value="about" aria-label="About" />
    </RadioGroup>,
  );
  const checked = group.querySelector("[aria-checked='true']");
  expect(checked?.getAttribute("role")).toBe("radio");
  expect(checked?.getAttribute("aria-label")).toBe("Events");
  expect(checked?.className).toContain("focus-visible:ring-ring");
  (checked as HTMLElement).focus();
  expect(document.activeElement).toBe(checked);
  await expectNoA11yViolations(group.outerHTML);
});

test("a radio with no accessible name is reported", async () => {
  mount(
    <RadioGroup aria-label="Chapter">
      <RadioGroupItem value="events" />
    </RadioGroup>,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("arrow down selects the next radio", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <RadioGroup defaultValue="events" aria-label="Chapter">
        <RadioGroupItem value="events" aria-label="Events" />
        <RadioGroupItem value="about" aria-label="About" />
      </RadioGroup>,
    );
  });
  const events = host.querySelector("[aria-checked='true']");
  if (!events) {
    throw new Error("Radio group did not render a checked item.");
  }
  vi.useFakeTimers();
  events.dispatchEvent(
    new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
  );
  flushSync(() => {
    vi.runAllTimers();
  });
  vi.useRealTimers();
  const about = host.querySelector("[aria-label='About']");
  expect(about?.getAttribute("aria-checked")).toBe("true");
  await expectNoA11yViolations(host.innerHTML);
});
