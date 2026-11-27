import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { ButtonGroup } from "./ButtonGroup";

test("groups related actions in a row", () => {
  const html = renderToStaticMarkup(
    <ButtonGroup
      label="Acciones del evento"
      actions={[
        { label: "Inscribirme" },
        { label: "Detalles", variant: "outline" },
      ]}
    />,
  );
  expect(html).toContain('role="group"');
  expect(html).toContain('aria-label="Acciones del evento"');
  expect(html).toContain('data-slot="button-group"');
  expect(html).toContain(">Inscribirme<");
  expect(html).toContain(">Detalles<");
  expect(html).toContain('type="button"');
  expect(html).toContain("bg-primary");
  expect(html).toContain("border-border");
  expect(html).toContain("flex-row");
  expect(html).toContain("gap-2");
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).not.toContain("style=");
});

test("uses the caller copy for English", () => {
  const html = renderToStaticMarkup(
    <ButtonGroup
      label="Event actions"
      actions={[
        { label: "Register" },
        { label: "Details", variant: "outline" },
      ]}
    />,
  );
  expect(html).toContain('aria-label="Event actions"');
  expect(html).toContain(">Register<");
  expect(html).toContain(">Details<");
  expect(html).not.toContain("Inscribirme");
});

test("disables one action", () => {
  const html = renderToStaticMarkup(
    <ButtonGroup
      label="Event actions"
      actions={[
        { label: "Register", disabled: true },
        { label: "Details", variant: "outline" },
      ]}
    />,
  );
  expect(html).toMatch(/<button(?=[^>]*\sdisabled="")[^>]*>Register/);
  expect(html).not.toMatch(/<button(?=[^>]*\sdisabled="")[^>]*>Details/);
});

test("button group source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "ButtonGroup.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Inscribirme|Detalles|Register|Details|Acciones)["']/,
    );
  }
});
