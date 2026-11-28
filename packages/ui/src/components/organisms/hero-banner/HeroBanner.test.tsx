import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { HeroBanner } from "./HeroBanner";

const chapter = {
  id: "hero",
  title: "Capítulo de España",
  description: "Formación y comunidad.",
  actionLabel: "Ver eventos",
  secondaryLabel: "Contacto",
} as const;

test("names the banner and offers two actions", () => {
  const html = renderToStaticMarkup(<HeroBanner {...chapter} />);
  expect(html).toContain('data-slot="hero-banner"');
  expect(html).toMatch(
    /<section(?=[^>]*aria-labelledby="hero")(?=[^>]*bg-secondary)(?=[^>]*w-full)[^>]*>/,
  );
  expect(html).toMatch(
    /<h1(?=[^>]*id="hero")(?=[^>]*text-secondary-foreground)[^>]*>Capítulo de España<\/h1>/,
  );
  expect(html).toContain(">Formación y comunidad.<");
  expect(html).toContain("text-secondary-foreground");
  expect(html).toMatch(
    /<button(?=[^>]*type="button")(?=[^>]*bg-primary)[^>]*>Ver eventos<\/button>/,
  );
  expect(html).toMatch(
    /<button(?=[^>]*type="button")(?=[^>]*border-border)[^>]*>Contacto<\/button>/,
  );
  expect(html).toContain("focus-visible:ring-ring");
  const banner = html.match(/<section[^>]*>/)?.[0] ?? "";
  expect(banner).not.toContain("style=");
  const buttons = html.match(/<button[^>]*>/g) ?? [];
  expect(buttons).toHaveLength(2);
  for (const button of buttons) {
    expect(button).not.toContain("style=");
  }
});

test("omits the second action when it has no label", () => {
  const html = renderToStaticMarkup(
    <HeroBanner
      id="hero"
      title="Capítulo de España"
      description="Formación y comunidad."
      actionLabel="Ver eventos"
    />,
  );
  expect(html.match(/<button/g)?.length).toBe(1);
  expect(html).not.toContain(">Contacto<");
});

test("renders the same banner in English", () => {
  const html = renderToStaticMarkup(
    <HeroBanner
      id="intro"
      title="Meet the chapter"
      description="Training and community."
      actionLabel="View events"
      secondaryLabel="Contact"
    />,
  );
  expect(html).toContain('aria-labelledby="intro"');
  expect(html).toContain(">Meet the chapter<");
  expect(html).toContain(">Training and community.<");
  expect(html).toContain(">View events<");
  expect(html).toContain(">Contact<");
  expect(html).not.toContain("Capítulo");
  expect(html).not.toContain("Formación");
  expect(html).not.toContain("Ver eventos");
  expect(html).not.toContain("Contacto");
});

test("hero banner source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "HeroBanner.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Capítulo|Formación|Ver eventos|Contacto|Meet the chapter|Training|View events)["']/,
    );
  }
});
