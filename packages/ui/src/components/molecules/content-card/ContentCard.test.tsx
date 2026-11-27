import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { ContentCard } from "./ContentCard";

test("composes a badge, a title, text, and a link", () => {
  const html = renderToStaticMarkup(
    <ContentCard
      badge="Evento"
      title="Encuentro en Madrid"
      text="El capítulo se reúne en Madrid."
      href="/eventos/madrid"
      linkLabel="Ver el evento"
    />,
  );
  expect(html).toContain('data-slot="content-card"');
  expect(html).toContain('data-slot="card"');
  expect(html).toContain('data-slot="badge"');
  expect(html).toContain('data-variant="secondary"');
  expect(html).toContain(">Evento<");
  expect(html).toContain("<h2");
  expect(html).toContain("Encuentro en Madrid");
  expect(html).toContain("El capítulo se reúne en Madrid.");
  expect(html).toContain('data-slot="link"');
  expect(html).toContain('href="/eventos/madrid"');
  expect(html).toContain(">Ver el evento<");
  expect(html).toContain("bg-secondary");
  expect(html).toContain("text-muted-foreground");
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).toContain("max-w-sm");
  expect(html).not.toContain("style=");
});

test("uses the caller copy for English", () => {
  const html = renderToStaticMarkup(
    <ContentCard
      badge="Event"
      badgeVariant="outline"
      title="Chapter meeting in Madrid"
      text="The chapter meets in Madrid."
      href="/events/madrid"
      linkLabel="View the event"
    />,
  );
  expect(html).toContain('data-variant="outline"');
  expect(html).toContain("border-border");
  expect(html).toContain("Chapter meeting in Madrid");
  expect(html).toContain("The chapter meets in Madrid.");
  expect(html).toContain('href="/events/madrid"');
  expect(html).toContain(">View the event<");
  expect(html).not.toContain("Encuentro");
});

test("content card source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "ContentCard.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Evento|Encuentro|Ver el evento|Chapter meeting|View the event)["']/,
    );
  }
});
