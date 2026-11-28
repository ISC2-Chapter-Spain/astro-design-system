import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SelectField } from "./SelectField";

const formats = [
  { value: "presencial", label: "Presencial" },
  { value: "online", label: "En línea" },
  { value: "hibrido", label: "Híbrido" },
] as const;

test("names a select and shows a hint", () => {
  const html = renderToStaticMarkup(
    <SelectField
      id="formato"
      name="formato"
      label="Formato"
      hint="Elige cómo quieres asistir."
      placeholder="Elige un formato"
      options={formats}
    />,
  );
  expect(html).toContain('data-slot="select-field"');
  expect(html).toContain('data-slot="label"');
  expect(html).toContain('for="formato"');
  expect(html).toContain(">Formato<");
  expect(html).toContain('data-slot="select-trigger"');
  expect(html).toContain('id="formato"');
  expect(html).toContain('role="combobox"');
  expect(html).toContain('name="formato"');
  expect(html).toContain(">Elige un formato<");
  expect(html).toContain(">Presencial<");
  expect(html).toContain(">En línea<");
  expect(html).toContain('id="formato-hint"');
  expect(html).toContain('aria-describedby="formato-hint"');
  expect(html).toContain("Elige cómo quieres asistir.");
  expect(html).toContain("text-muted-foreground");
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).toContain("min-w-full");
  expect(html).toContain("w-full");
  expect(html).not.toContain('aria-invalid="');
  const button = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(button).not.toContain("style=");
});

test("uses the caller copy for an English error", () => {
  const html = renderToStaticMarkup(
    <SelectField
      id="format"
      label="Format"
      error="The format is required."
      options={[{ value: "online", label: "Online" }]}
    />,
  );
  expect(html).toContain(">Format<");
  expect(html).toContain('aria-invalid="true"');
  expect(html).toContain('id="format-error"');
  expect(html).toContain('aria-describedby="format-error"');
  expect(html).toContain("The format is required.");
  expect(html).toContain("text-destructive");
  expect(html).toContain("aria-invalid:border-destructive");
  expect(html).not.toContain("Formato");
  expect(html).not.toContain("asistir");
});

test("describes the field with both a hint and an error", () => {
  const html = renderToStaticMarkup(
    <SelectField
      id="formato"
      label="Formato"
      hint="Elige cómo quieres asistir."
      error="El formato es obligatorio."
      options={formats}
    />,
  );
  expect(html).toContain('aria-describedby="formato-hint formato-error"');
  expect(html).toContain("Elige cómo quieres asistir.");
  expect(html).toContain("El formato es obligatorio.");
});

test("disables the trigger", () => {
  const html = renderToStaticMarkup(
    <SelectField id="formato" label="Formato" options={formats} disabled />,
  );
  expect(html).toMatch(/<button(?=[^>]*\sdisabled="")[^>]*>/);
});

test("select field source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "SelectField.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Formato|asistir|obligatorio|Format|required|Presencial|Híbrido)["']/,
    );
  }
});
