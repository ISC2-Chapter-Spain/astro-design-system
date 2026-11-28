import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { CertificationInterestQuiz } from "./CertificationInterestQuiz";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Certification quiz did not render.");
  }
  return element as HTMLElement;
}

const steps = [
  {
    id: "experience",
    question: "¿Cuánta experiencia tienes?",
    options: [
      { value: "lt-1", label: "Menos de un año" },
      { value: "gt-1", label: "Más de un año" },
    ],
  },
  {
    id: "aim",
    question: "¿Qué buscas?",
    options: [
      { value: "exam", label: "Preparar un examen" },
      { value: "chapter", label: "Conocer el capítulo" },
    ],
  },
];

const chapter = {
  id: "quiz",
  title: "Tu interés",
  steps,
  actionLabel: "Siguiente",
  finishLabel: "Ver el resultado",
  progressLabel: (current: number, total: number) =>
    `Paso ${current} de ${total}`,
  resultTitle: "Listo",
  resultText: "Gracias. Esto es un ejemplo.",
};

function choose(root: ParentNode, label: string) {
  const radio = [...root.querySelectorAll("[role='radio']")].find((entry) =>
    entry.getAttribute("aria-labelledby")
      ? document.getElementById(entry.getAttribute("aria-labelledby") ?? "")
          ?.textContent === label
      : entry.closest("div")?.textContent?.includes(label),
  );
  const target =
    radio ??
    [...root.querySelectorAll("label")].find(
      (entry) => entry.textContent === label,
    );
  if (!target) {
    throw new Error(`Quiz did not render ${label}.`);
  }
  flushSync(() => {
    target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
}

function press(root: ParentNode, label: string) {
  const button = [...root.querySelectorAll("button")].find(
    (entry) => entry.textContent === label,
  );
  if (!button) {
    throw new Error(`Quiz did not render ${label}.`);
  }
  flushSync(() => {
    button.click();
  });
}

test("a named quiz can receive focus and has no axe violations", async () => {
  const section = mount(<CertificationInterestQuiz {...chapter} />);
  expect(section.tagName).toBe("SECTION");
  expect(section.getAttribute("aria-labelledby")).toBe("quiz");
  const title = section.querySelector("h2");
  expect(title?.id).toBe("quiz");
  expect(title?.textContent).toBe("Tu interés");
  const radio = section.querySelector<HTMLElement>("[role='radio']");
  radio?.focus();
  expect(document.activeElement).toBe(radio);
  await expectNoA11yViolations(section.outerHTML);
});

test("a continue control with no accessible name is reported", async () => {
  mount(
    <CertificationInterestQuiz
      {...chapter}
      steps={[steps[0]]}
      actionLabel=""
      finishLabel=""
    />,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("finishing the steps reports the answers and moves focus", () => {
  const onComplete = vi.fn();
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <CertificationInterestQuiz {...chapter} onComplete={onComplete} />,
    );
  });
  expect(document.activeElement).not.toHaveAttribute("role", "radio");
  choose(host, "Menos de un año");
  press(host, "Siguiente");
  expect(host.textContent).toContain("¿Qué buscas?");
  expect(host.textContent).toContain("Paso 2 de 2");
  expect(document.activeElement?.getAttribute("role")).toBe("radio");
  choose(host, "Preparar un examen");
  press(host, "Ver el resultado");
  expect(onComplete).toHaveBeenCalledOnce();
  expect(onComplete).toHaveBeenCalledWith([
    { id: "experience", value: "lt-1" },
    { id: "aim", value: "exam" },
  ]);
  expect(host.textContent).toContain("Listo");
  expect(host.textContent).toContain("Gracias. Esto es un ejemplo.");
  expect(document.activeElement?.hasAttribute("data-quiz-result")).toBe(true);
  root.unmount();
});
