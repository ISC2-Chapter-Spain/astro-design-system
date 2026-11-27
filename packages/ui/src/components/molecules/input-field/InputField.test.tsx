import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { InputField } from "./InputField";

test("names a text field and shows a hint", () => {
  const html = renderToStaticMarkup(
    <InputField
      id="nombre"
      name="nombre"
      label="Nombre"
      hint="Como aparece en el certificado."
      placeholder="Ana Pérez"
    />,
  );
  expect(html).toContain('data-slot="input-field"');
  expect(html).toContain('data-slot="label"');
  expect(html).toContain('for="nombre"');
  expect(html).toContain(">Nombre<");
  expect(html).toContain('data-slot="input"');
  expect(html).toContain('id="nombre"');
  expect(html).toContain('name="nombre"');
  expect(html).toContain('type="text"');
  expect(html).toContain('placeholder="Ana Pérez"');
  expect(html).toContain('id="nombre-hint"');
  expect(html).toContain('aria-describedby="nombre-hint"');
  expect(html).toContain("Como aparece en el certificado.");
  expect(html).toContain("text-muted-foreground");
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).toContain("w-full");
  expect(html).not.toContain('aria-invalid="');
  expect(html).not.toContain("style=");
});

test("uses the caller copy for an English error", () => {
  const html = renderToStaticMarkup(
    <InputField
      id="name"
      label="Name"
      type="email"
      error="The name is required."
    />,
  );
  expect(html).toContain('type="email"');
  expect(html).toContain(">Name<");
  expect(html).toContain('aria-invalid="true"');
  expect(html).toContain('id="name-error"');
  expect(html).toContain('aria-describedby="name-error"');
  expect(html).toContain("The name is required.");
  expect(html).toContain("text-destructive");
  expect(html).toContain("aria-invalid:border-destructive");
  expect(html).not.toContain("Nombre");
  expect(html).not.toContain("certificado");
});

test("describes the field with both a hint and an error", () => {
  const html = renderToStaticMarkup(
    <InputField
      id="nombre"
      label="Nombre"
      hint="Como aparece en el certificado."
      error="El nombre es obligatorio."
    />,
  );
  expect(html).toContain('aria-describedby="nombre-hint nombre-error"');
  expect(html).toContain("Como aparece en el certificado.");
  expect(html).toContain("El nombre es obligatorio.");
});

test("disables the input", () => {
  const html = renderToStaticMarkup(
    <InputField id="nombre" label="Nombre" disabled />,
  );
  expect(html).toMatch(/<input(?=[^>]*\sdisabled="")[^>]*>/);
});

test("input field source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "InputField.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Nombre|certificado|obligatorio|Name|required|Ana)["']/,
    );
  }
});
