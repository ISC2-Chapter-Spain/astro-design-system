import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { CertificationQuizDemo } from "./CertificationQuizDemo";

test("the spanish quiz demo is one page with a sample question", () => {
  const html = renderToStaticMarkup(<CertificationQuizDemo />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('data-slot="marketing-page-shell"');
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain('data-slot="certification-interest-quiz"');
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toContain("Saltar al contenido");
  expect(html).toContain("Cuestionario");
  expect(html).toContain("Tu interés");
  expect(html).toContain("¿Cuánta experiencia tienes?");
  expect(html).toContain("Paso 1 de 2");
  expect(html).toContain('href="/ds/quiz"');
  expect(html).not.toContain('role="status"');
});

test("the english quiz demo uses the english fixture", () => {
  const html = renderToStaticMarkup(<CertificationQuizDemo locale="en" />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html).toContain("Skip to content");
  expect(html).toContain("Quiz");
  expect(html).toContain("Your interest");
  expect(html).toContain("How much experience do you have?");
  expect(html).toContain("Step 1 of 2");
  expect(html).toContain('href="/ds/quiz/en"');
  expect(html).not.toContain("Saltar al contenido");
  expect(html).not.toContain("Cuestionario");
  expect(html).not.toContain("Tu interés");
  expect(html).not.toContain("¿Cuánta experiencia tienes?");
  expect(html).not.toContain("Paso 1 de 2");
});

function choose(root: ParentNode, label: string) {
  const name = [...root.querySelectorAll("label")].find(
    (entry) => entry.textContent === label,
  );
  const id = name?.getAttribute("for");
  const radio = id ? document.getElementById(id) : null;
  if (!radio) {
    throw new Error(`Quiz did not render ${label}.`);
  }
  flushSync(() => {
    radio.click();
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

test("finishing the sample quiz keeps the answers in the demo", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<CertificationQuizDemo />);
  });
  choose(host, "Menos de un año");
  press(host, "Siguiente");
  expect(host.textContent).toContain("¿Qué buscas?");
  expect(host.textContent).toContain("Paso 2 de 2");
  choose(host, "Preparar un examen");
  press(host, "Ver el resultado");
  expect(host.textContent).toContain("Listo");
  expect(host.textContent).toContain("Gracias. Esto es un ejemplo.");
  const status = host.querySelector('[role="status"]');
  expect(status?.textContent).toContain("lt-1, exam");
  expect(status?.textContent).toContain("no se guardan");
  root.unmount();
});
