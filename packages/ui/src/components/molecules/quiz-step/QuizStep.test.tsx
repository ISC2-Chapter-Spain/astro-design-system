import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { QuizStep } from "./QuizStep";

const formats = [
  { value: "presencial", label: "Presencial" },
  { value: "online", label: "En línea" },
] as const;

test("names a question and holds the continue button until a choice exists", () => {
  const html = renderToStaticMarkup(
    <QuizStep
      id="formato"
      name="formato"
      question="¿Cómo prefieres asistir?"
      hint="Elige una opción."
      actionLabel="Siguiente"
      options={formats}
    />,
  );
  expect(html).toContain('data-slot="quiz-step"');
  expect(html).toContain('data-slot="radio-field"');
  expect(html).toContain('id="formato-label"');
  expect(html).toContain(">¿Cómo prefieres asistir?<");
  expect(html).toContain('role="radiogroup"');
  expect(html).toContain('aria-labelledby="formato-label"');
  expect(html).toContain('name="formato"');
  expect(html).toContain(">Presencial<");
  expect(html).toContain(">En línea<");
  expect(html).toContain('id="formato-hint"');
  expect(html).toContain('aria-describedby="formato-hint"');
  expect(html).toContain("Elige una opción.");
  expect(html).toContain("text-muted-foreground");
  expect(html).toContain('data-slot="button"');
  expect(html).toContain('type="button"');
  expect(html).toContain(">Siguiente<");
  expect(html).toMatch(
    /<button(?=[^>]*\sdisabled="")[^>]*>Siguiente<\/button>/,
  );
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).toContain("w-full");
  expect(html).not.toContain('aria-invalid="');
  const radios = html.match(/<button(?=[^>]*role="radio")[^>]*>/g) ?? [];
  expect(radios.length).toBe(2);
  for (const radio of radios) {
    expect(radio).not.toContain('disabled=""');
    expect(radio).not.toContain("style=");
  }
  const action = html.match(/<button[^>]*>Siguiente<\/button>/)?.[0] ?? "";
  expect(action.startsWith("<button")).toBe(true);
  expect(action.slice(0, action.indexOf(">"))).not.toContain("style=");
});

test("uses the caller copy for an English error", () => {
  const html = renderToStaticMarkup(
    <QuizStep
      id="format"
      question="How do you want to attend?"
      error="Choose a format."
      actionLabel="Next"
      options={[{ value: "online", label: "Online" }]}
    />,
  );
  expect(html).toContain(">How do you want to attend?<");
  expect(html).toContain('aria-invalid="true"');
  expect(html).toContain('id="format-error"');
  expect(html).toContain('aria-describedby="format-error"');
  expect(html).toContain("Choose a format.");
  expect(html).toContain("text-destructive");
  expect(html).toContain(">Next<");
  expect(html).not.toContain("asistir");
  expect(html).not.toContain("Siguiente");
});

test("describes the question with both a hint and an error", () => {
  const html = renderToStaticMarkup(
    <QuizStep
      id="formato"
      question="¿Cómo prefieres asistir?"
      hint="Elige una opción."
      error="Elige un formato."
      actionLabel="Siguiente"
      options={formats}
    />,
  );
  expect(html).toContain('aria-describedby="formato-hint formato-error"');
  expect(html).toContain("Elige una opción.");
  expect(html).toContain("Elige un formato.");
});

test("enables continue when a choice is already selected", () => {
  const html = renderToStaticMarkup(
    <QuizStep
      id="formato"
      question="¿Cómo prefieres asistir?"
      actionLabel="Siguiente"
      options={formats}
      defaultValue="presencial"
    />,
  );
  expect(html).toContain('aria-checked="true"');
  const action = html.match(/<button[^>]*>Siguiente<\/button>/)?.[0] ?? "";
  expect(action).not.toContain('disabled=""');
});

test("disables the question and the continue button", () => {
  const html = renderToStaticMarkup(
    <QuizStep
      id="formato"
      question="¿Cómo prefieres asistir?"
      actionLabel="Siguiente"
      options={formats}
      defaultValue="presencial"
      disabled
    />,
  );
  expect(html).toMatch(
    /<button(?=[^>]*role="radio")(?=[^>]*\sdisabled="")[^>]*>/,
  );
  expect(html).toMatch(
    /<button(?=[^>]*\sdisabled="")[^>]*>Siguiente<\/button>/,
  );
});

test("quiz step source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "QuizStep.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](asistir|Presencial|Siguiente|formato|attend|Next|format|Elige)["']/,
    );
  }
});
