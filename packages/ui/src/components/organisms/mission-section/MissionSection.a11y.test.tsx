import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { MissionSection } from "./MissionSection";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Mission section did not render.");
  }
  return element as HTMLElement;
}

const chapter = {
  id: "mission",
  title: "Misión",
  description: "Impulsar la ciberseguridad en España.",
  objectives: [
    { title: "Formación", text: "Cursos y talleres." },
    { title: "Comunidad", text: "Encuentros del capítulo." },
  ],
  actionLabel: "Únete",
};

test("a named mission can receive focus and has no axe violations", async () => {
  const section = mount(<MissionSection {...chapter} />);
  expect(section.tagName).toBe("SECTION");
  expect(section.getAttribute("aria-labelledby")).toBe("mission");
  const title = section.querySelector("h2");
  expect(title?.id).toBe("mission");
  expect(title?.textContent).toBe("Misión");
  const action = section.querySelector("button");
  action?.focus();
  expect(document.activeElement).toBe(action);
  await expectNoA11yViolations(section.outerHTML);
});

test("an action with no accessible name is reported", async () => {
  mount(<MissionSection {...chapter} actionLabel="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a mission without an action stays clean", async () => {
  const section = mount(
    <MissionSection
      id="mission"
      title="Misión"
      description="Impulsar la ciberseguridad en España."
      objectives={chapter.objectives}
    />,
  );
  expect(section.querySelector("button")).toBeNull();
  await expectNoA11yViolations(section.outerHTML);
});

test("the action reports that it was pressed", () => {
  const onAction = vi.fn();
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<MissionSection {...chapter} onAction={onAction} />);
  });
  const action = host.querySelector("button");
  flushSync(() => {
    action?.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  expect(onAction).toHaveBeenCalledOnce();
  root.unmount();
});
