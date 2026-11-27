import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { RadioField } from "./RadioField";

const spanish = {
  id: "formato",
  name: "formato",
  label: "Formato",
  hint: "Elige cómo asistir.",
  defaultValue: "presencial",
  options: [
    { value: "presencial", label: "Presencial" },
    { value: "en-linea", label: "En línea" },
  ],
};

test("names a radio group and shows a hint", () => {
  const html = renderToStaticMarkup(<RadioField {...spanish} />);
  expect(html).toContain('data-slot="radio-field"');
  expect(html).toContain('id="formato-label"');
  expect(html).toContain(">Formato<");
  expect(html).toContain('data-slot="radio-group"');
  expect(html).toContain('role="radiogroup"');
  expect(html).toContain('aria-labelledby="formato-label"');
  expect(html).toContain('aria-describedby="formato-hint"');
  expect(html).toContain('id="formato-hint"');
  expect(html).toContain("Elige cómo asistir.");
  expect(html).toContain('data-slot="radio-group-item"');
  expect(html).toContain('value="presencial"');
  expect(html).toContain('id="formato-0"');
  expect(html).toContain('for="formato-0"');
  expect(html).toContain(">Presencial<");
  expect(html).toContain(">En línea<");
  expect(html).toContain('aria-checked="true"');
  expect(html).toContain("border-primary");
  expect(html).toContain("text-muted-foreground");
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).toContain('name="formato"');
  const item = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(item).not.toContain("style=");
  expect(html).not.toContain('aria-invalid="');
});

test("uses the caller copy for an English error", () => {
  const html = renderToStaticMarkup(
    <RadioField
      id="format"
      label="Format"
      error="Choose a format."
      options={[
        { value: "in-person", label: "In person" },
        { value: "online", label: "Online" },
      ]}
    />,
  );
  expect(html).toContain(">Format<");
  expect(html).toContain(">In person<");
  expect(html).toContain(">Online<");
  expect(html).toContain('aria-invalid="true"');
  expect(html).toContain('id="format-error"');
  expect(html).toContain('aria-describedby="format-error"');
  expect(html).toContain("Choose a format.");
  expect(html).toContain("text-destructive");
  expect(html).not.toContain("Formato");
  expect(html).not.toContain("Presencial");
});

test("describes the group with both a hint and an error", () => {
  const html = renderToStaticMarkup(
    <RadioField {...spanish} error="Elige un formato." />,
  );
  expect(html).toContain('aria-describedby="formato-hint formato-error"');
  expect(html).toContain("Elige cómo asistir.");
  expect(html).toContain("Elige un formato.");
});

test("disables one choice", () => {
  const html = renderToStaticMarkup(
    <RadioField
      id="formato"
      label="Formato"
      options={[
        { value: "presencial", label: "Presencial" },
        { value: "archivo", label: "Archivo", disabled: true },
      ]}
    />,
  );
  const buttons = [...html.matchAll(/<button[^>]*>/g)].map((match) => match[0]);
  expect(buttons[0]).not.toContain('disabled=""');
  expect(buttons[1]).toContain('disabled=""');
});

test("radio field source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "RadioField.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Formato|Presencial|En línea|Format|In person|Online|Archivo)["']/,
    );
  }
});
