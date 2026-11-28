import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { TextareaField } from "./TextareaField";

test("names a multiline field and shows a hint", () => {
  const html = renderToStaticMarkup(
    <TextareaField
      id="mensaje"
      name="mensaje"
      label="Mensaje"
      hint="Cuéntanos en qué podemos ayudarte."
      placeholder="Hola, capítulo"
      rows={4}
    />,
  );
  expect(html).toContain('data-slot="textarea-field"');
  expect(html).toContain('data-slot="label"');
  expect(html).toContain('for="mensaje"');
  expect(html).toContain(">Mensaje<");
  expect(html).toContain('data-slot="textarea"');
  expect(html).toContain("<textarea");
  expect(html).toContain('id="mensaje"');
  expect(html).toContain('name="mensaje"');
  expect(html).toContain('rows="4"');
  expect(html).toContain('placeholder="Hola, capítulo"');
  expect(html).toContain('id="mensaje-hint"');
  expect(html).toContain('aria-describedby="mensaje-hint"');
  expect(html).toContain("Cuéntanos en qué podemos ayudarte.");
  expect(html).toContain("text-muted-foreground");
  expect(html).toContain("min-h-16");
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).toContain("w-full");
  expect(html).not.toContain('aria-invalid="');
  expect(html).not.toContain("style=");
});

test("uses the caller copy for an English error", () => {
  const html = renderToStaticMarkup(
    <TextareaField
      id="message"
      label="Message"
      error="The message is required."
    />,
  );
  expect(html).toContain(">Message<");
  expect(html).toContain('aria-invalid="true"');
  expect(html).toContain('id="message-error"');
  expect(html).toContain('aria-describedby="message-error"');
  expect(html).toContain("The message is required.");
  expect(html).toContain("text-destructive");
  expect(html).toContain("aria-invalid:border-destructive");
  expect(html).not.toContain("Mensaje");
  expect(html).not.toContain("ayudarte");
});

test("describes the field with both a hint and an error", () => {
  const html = renderToStaticMarkup(
    <TextareaField
      id="mensaje"
      label="Mensaje"
      hint="Cuéntanos en qué podemos ayudarte."
      error="El mensaje es obligatorio."
    />,
  );
  expect(html).toContain('aria-describedby="mensaje-hint mensaje-error"');
  expect(html).toContain("Cuéntanos en qué podemos ayudarte.");
  expect(html).toContain("El mensaje es obligatorio.");
});

test("disables the textarea", () => {
  const html = renderToStaticMarkup(
    <TextareaField id="mensaje" label="Mensaje" disabled />,
  );
  expect(html).toMatch(/<textarea(?=[^>]*\sdisabled="")[^>]*>/);
});

test("textarea field source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "TextareaField.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Mensaje|ayudarte|obligatorio|Message|required|Hola)["']/,
    );
  }
});
