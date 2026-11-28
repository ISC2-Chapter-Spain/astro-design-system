import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { QuizStep } from "./QuizStep";

const formats = [
  { value: "in-person", label: "In person" },
  { value: "online", label: "Online" },
] as const;

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Quiz step did not render.");
  }
  return element as HTMLElement;
}

function actionButton(root: ParentNode): HTMLButtonElement {
  const button = [...root.querySelectorAll("button")].find(
    (entry) => entry.textContent === "Next",
  );
  if (!button) {
    throw new Error("Quiz step did not render a continue button.");
  }
  return button as HTMLButtonElement;
}

test("a named step can be focused and has no axe violations", async () => {
  const step = mount(
    <QuizStep
      id="format"
      question="How do you want to attend?"
      hint="Choose one option."
      actionLabel="Next"
      options={formats}
      defaultValue="in-person"
    />,
  );
  const group = step.querySelector("[role='radiogroup']");
  const hint = step.querySelector("#format-hint");
  const button = actionButton(step);
  expect(group?.getAttribute("aria-labelledby")).toBe("format-label");
  expect(step.querySelector("#format-label")?.textContent).toBe(
    "How do you want to attend?",
  );
  expect(hint?.textContent).toBe("Choose one option.");
  expect(button.disabled).toBe(false);
  expect(button.className).toContain("focus-visible:ring-ring");
  button.focus();
  expect(document.activeElement).toBe(button);
  await expectNoA11yViolations(step.outerHTML);
});

test("an error keeps the question named and has no axe violations", async () => {
  const step = mount(
    <QuizStep
      id="format"
      question="How do you want to attend?"
      error="Choose a format."
      actionLabel="Next"
      options={formats}
    />,
  );
  const group = step.querySelector("[role='radiogroup']");
  const error = step.querySelector("#format-error");
  expect(group?.getAttribute("aria-invalid")).toBe("true");
  expect(group?.getAttribute("aria-describedby")).toBe("format-error");
  expect(error?.textContent).toBe("Choose a format.");
  expect(actionButton(step).disabled).toBe(true);
  await expectNoA11yViolations(step.outerHTML);
});

test("a choice enables continue and the button reports that choice", () => {
  const values: string[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <QuizStep
        id="format"
        question="How do you want to attend?"
        actionLabel="Next"
        options={formats}
        defaultValue="in-person"
        onContinue={(value) => {
          values.push(value);
        }}
      />,
    );
  });
  const current = host.querySelector("[aria-checked='true']");
  if (!current) {
    throw new Error("Quiz step did not render a checked choice.");
  }
  vi.useFakeTimers();
  current.dispatchEvent(
    new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
  );
  flushSync(() => {
    vi.runAllTimers();
  });
  vi.useRealTimers();
  const button = actionButton(host);
  expect(button.disabled).toBe(false);
  flushSync(() => {
    button.click();
  });
  expect(values).toEqual(["online"]);
  root.unmount();
});

test("a step with no action label is reported", async () => {
  mount(
    <QuizStep
      id="format"
      question="How do you want to attend?"
      actionLabel=""
      options={formats}
      defaultValue="in-person"
    />,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a disabled step stays disabled and is not focused", async () => {
  const step = mount(
    <QuizStep
      id="format"
      question="How do you want to attend?"
      actionLabel="Next"
      options={formats}
      defaultValue="in-person"
      disabled
    />,
  );
  const radio = step.querySelector("[role='radio']") as HTMLButtonElement;
  const button = actionButton(step);
  expect(radio.disabled).toBe(true);
  expect(button.disabled).toBe(true);
  button.focus();
  expect(document.activeElement).not.toBe(button);
  radio.focus();
  expect(document.activeElement).not.toBe(radio);
  await expectNoA11yViolations(step.outerHTML);
});
