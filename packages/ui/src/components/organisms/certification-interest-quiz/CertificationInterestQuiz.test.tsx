import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { CertificationInterestQuiz } from "./CertificationInterestQuiz";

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
] as const;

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
} as const;

test("names the quiz and shows the first step", () => {
  const html = renderToStaticMarkup(<CertificationInterestQuiz {...chapter} />);
  expect(html).toContain('data-slot="certification-interest-quiz"');
  expect(html).toMatch(
    /<section(?=[^>]*aria-labelledby="quiz")(?=[^>]*bg-background)(?=[^>]*w-full)[^>]*>/,
  );
  expect(html).toMatch(
    /<h2(?=[^>]*id="quiz")(?=[^>]*text-foreground)[^>]*>Tu interés<\/h2>/,
  );
  expect(html).toContain(">Paso 1 de 2<");
  expect(html).toContain('data-slot="quiz-step"');
  expect(html).toContain('data-slot="radio-field"');
  expect(html).toContain(">¿Cuánta experiencia tienes?<");
  expect(html).toContain(">Menos de un año<");
  expect(html).toContain(">Más de un año<");
  expect(html).toMatch(
    /<button(?=[^>]*type="button")(?=[^>]*bg-primary)[^>]*>Siguiente<\/button>/,
  );
  expect(html).not.toContain("¿Qué buscas?");
  expect(html).not.toContain("Ver el resultado");
  expect(html).not.toContain(">Listo<");
  expect(html).toContain("focus-visible:ring-ring");
  const section = html.match(/<section[^>]*>/)?.[0] ?? "";
  expect(section).not.toContain("style=");
});

test("omits the step when there are no questions", () => {
  const html = renderToStaticMarkup(
    <CertificationInterestQuiz {...chapter} steps={[]} />,
  );
  expect(html).toContain(">Tu interés<");
  expect(html).not.toContain('data-slot="quiz-step"');
  expect(html).not.toContain("<button");
  expect(html).not.toContain(">Listo<");
});

test("renders the same quiz in English", () => {
  const html = renderToStaticMarkup(
    <CertificationInterestQuiz
      id="interest"
      title="Your interest"
      steps={[
        {
          id: "experience",
          question: "How much experience do you have?",
          options: [
            { value: "lt-1", label: "Less than a year" },
            { value: "gt-1", label: "More than a year" },
          ],
        },
      ]}
      actionLabel="Next"
      finishLabel="See the result"
      progressLabel={(current, total) => `Step ${current} of ${total}`}
      resultTitle="Ready"
      resultText="Thanks. This is a sample."
    />,
  );
  expect(html).toContain('aria-labelledby="interest"');
  expect(html).toContain(">Your interest<");
  expect(html).toContain(">Step 1 of 1<");
  expect(html).toContain(">How much experience do you have?<");
  expect(html).toContain(">Less than a year<");
  expect(html).toContain(">See the result<");
  expect(html).not.toContain("Tu interés");
  expect(html).not.toContain("Paso");
  expect(html).not.toContain("experiencia tienes");
  expect(html).not.toContain("Siguiente");
  expect(html).not.toContain("Listo");
});

test("certification quiz source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "CertificationInterestQuiz.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Tu interés|Paso|Siguiente|Ver el resultado|Listo|Your interest|Next|See the result|Ready)["']/,
    );
  }
});
