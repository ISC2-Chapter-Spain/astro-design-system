import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { RadioField } from "./RadioField";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Radio field did not render.");
  }
  return element as HTMLElement;
}

const format = {
  id: "format",
  label: "Format",
  hint: "Choose how you will attend.",
  defaultValue: "in-person",
  options: [
    { value: "in-person", label: "In person" },
    { value: "online", label: "Online" },
  ],
};

test("a labeled group can focus a choice and has no axe violations", async () => {
  const field = mount(<RadioField {...format} />);
  const group = field.querySelector("[role='radiogroup']");
  const radios = [...field.querySelectorAll("[role='radio']")];
  expect(group?.getAttribute("aria-labelledby")).toBe("format-label");
  expect(field.querySelector("#format-label")?.textContent).toBe("Format");
  expect(radios[0]?.getAttribute("aria-checked")).toBe("true");
  expect(
    (radios[0] as HTMLButtonElement | undefined)?.labels?.[0]?.textContent,
  ).toBe("In person");
  expect(radios[0]?.className).toContain("focus-visible:ring-ring");
  (radios[0] as HTMLElement).focus();
  expect(document.activeElement).toBe(radios[0]);
  await expectNoA11yViolations(field.outerHTML);
});

test("an error keeps the group named and has no axe violations", async () => {
  const field = mount(
    <RadioField
      id="format"
      label="Format"
      error="Choose a format."
      options={format.options}
    />,
  );
  const group = field.querySelector("[role='radiogroup']");
  expect(group?.getAttribute("aria-invalid")).toBe("true");
  expect(group?.getAttribute("aria-describedby")).toBe("format-error");
  expect(field.querySelector("#format-error")?.textContent).toBe(
    "Choose a format.",
  );
  await expectNoA11yViolations(field.outerHTML);
});

test("arrow down selects the next choice", () => {
  const values: string[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <RadioField
        {...format}
        onValueChange={(value) => {
          values.push(value);
        }}
      />,
    );
  });
  const current = host.querySelector("[aria-checked='true']");
  if (!current) {
    throw new Error("Radio field did not render a checked choice.");
  }
  vi.useFakeTimers();
  current.dispatchEvent(
    new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
  );
  flushSync(() => {
    vi.runAllTimers();
  });
  vi.useRealTimers();
  const online = host.querySelector("#format-1");
  expect(online?.getAttribute("aria-checked")).toBe("true");
  expect(values).toEqual(["online"]);
  root.unmount();
});

test("a choice with no name is reported", async () => {
  mount(
    <RadioField
      id="format"
      label="Format"
      options={[{ value: "online", label: "" }]}
    />,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a disabled choice stays disabled and is not focused", async () => {
  const field = mount(
    <RadioField
      id="format"
      label="Format"
      defaultValue="in-person"
      options={[
        { value: "in-person", label: "In person" },
        { value: "archive", label: "Archive", disabled: true },
      ]}
    />,
  );
  const archive = field.querySelector("#format-1") as HTMLButtonElement;
  expect(archive.disabled).toBe(true);
  archive.focus();
  expect(document.activeElement).not.toBe(archive);
  await expectNoA11yViolations(field.outerHTML);
});
