import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { CheckboxField } from "./CheckboxField";

test("names a checkbox and shows a hint", () => {
  const html = renderToStaticMarkup(
    <CheckboxField
      id="consentimiento"
      name="consentimiento"
      label="Acepto el código de conducta."
      hint="Puedes retirarlo cuando quieras."
    />,
  );
  expect(html).toContain('data-slot="checkbox-field"');
  expect(html).toContain('data-slot="label"');
  expect(html).toContain('for="consentimiento"');
  expect(html).toContain(">Acepto el código de conducta.<");
  expect(html).toContain('data-slot="checkbox"');
  expect(html).toContain('id="consentimiento"');
  expect(html).toContain('role="checkbox"');
  expect(html).toContain('aria-checked="false"');
  expect(html).toContain('name="consentimiento"');
  expect(html).toContain('id="consentimiento-hint"');
  expect(html).toContain('aria-describedby="consentimiento-hint"');
  expect(html).toContain("Puedes retirarlo cuando quieras.");
  expect(html).toContain("text-muted-foreground");
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).toContain("items-center");
  expect(html).toContain("w-full");
  expect(html).not.toContain('aria-invalid="');
  const button = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(button).not.toContain("style=");
});

test("uses the caller copy for an English error", () => {
  const html = renderToStaticMarkup(
    <CheckboxField
      id="consent"
      label="I accept the code of conduct."
      error="Consent is required."
    />,
  );
  expect(html).toContain(">I accept the code of conduct.<");
  expect(html).toContain('aria-invalid="true"');
  expect(html).toContain('id="consent-error"');
  expect(html).toContain('aria-describedby="consent-error"');
  expect(html).toContain("Consent is required.");
  expect(html).toContain("text-destructive");
  expect(html).toContain("aria-invalid:border-destructive");
  expect(html).not.toContain("Acepto");
  expect(html).not.toContain("conducta");
});

test("describes the field with both a hint and an error", () => {
  const html = renderToStaticMarkup(
    <CheckboxField
      id="consentimiento"
      label="Acepto el código de conducta."
      hint="Puedes retirarlo cuando quieras."
      error="El consentimiento es obligatorio."
    />,
  );
  expect(html).toContain(
    'aria-describedby="consentimiento-hint consentimiento-error"',
  );
  expect(html).toContain("Puedes retirarlo cuando quieras.");
  expect(html).toContain("El consentimiento es obligatorio.");
});

test("disables the checkbox", () => {
  const html = renderToStaticMarkup(
    <CheckboxField
      id="consentimiento"
      label="Acepto el código de conducta."
      disabled
    />,
  );
  expect(html).toMatch(/<button(?=[^>]*\sdisabled="")[^>]*>/);
});

test("checkbox field source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "CheckboxField.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Acepto|conducta|consentimiento|obligatorio|accept|Consent|required|retirarlo)["']/,
    );
  }
});
