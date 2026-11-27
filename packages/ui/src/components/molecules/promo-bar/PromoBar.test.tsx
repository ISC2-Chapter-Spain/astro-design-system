import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { PromoBar } from "./PromoBar";

test("shows a registration message, a detail link, and a register action", () => {
  const html = renderToStaticMarkup(
    <PromoBar
      label="Registro"
      message="La inscripción al encuentro de Madrid está abierta."
      linkLabel="Detalles"
      href="/eventos/madrid"
      actionLabel="Regístrate"
    />,
  );
  expect(html).toContain('role="region"');
  expect(html).toContain('aria-label="Registro"');
  expect(html).toContain('data-slot="promo-bar"');
  expect(html).toContain("La inscripción al encuentro de Madrid está abierta.");
  expect(html).toContain('data-slot="link"');
  expect(html).toContain('href="/eventos/madrid"');
  expect(html).toContain(">Detalles<");
  expect(html).toContain('data-slot="button"');
  expect(html).toContain('type="button"');
  expect(html).toContain(">Regístrate<");
  expect(html).toContain("bg-secondary");
  expect(html).toContain("text-secondary-foreground");
  expect(html).toContain("border-border");
  expect(html).toContain("bg-primary");
  expect(html).toContain("text-primary");
  expect(html).toContain("underline");
  expect(html).toContain("flex-row");
  expect(html).toContain("gap-4");
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).not.toContain("style=");
});

test("uses the caller copy for English", () => {
  const html = renderToStaticMarkup(
    <PromoBar
      label="Registration"
      message="Registration for the Madrid meeting is open."
      linkLabel="Details"
      href="/events/madrid"
      actionLabel="Register"
    />,
  );
  expect(html).toContain('aria-label="Registration"');
  expect(html).toContain("Registration for the Madrid meeting is open.");
  expect(html).toContain('href="/events/madrid"');
  expect(html).toContain(">Details<");
  expect(html).toContain(">Register<");
  expect(html).not.toContain("Regístrate");
  expect(html).not.toContain("Detalles");
});

test("promo bar source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "PromoBar.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Registro|Regístrate|Detalles|Registration|Register|Details)["']/,
    );
  }
});
