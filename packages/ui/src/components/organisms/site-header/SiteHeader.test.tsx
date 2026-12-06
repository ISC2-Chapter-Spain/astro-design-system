import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeader } from "./SiteHeader";

const chapter = {
  homeHref: "/",
  wordmark: "ISC2 Chapter Spain",
  skipLabel: "Saltar al contenido",
  skipHref: "#contenido",
  navLabel: "Principal",
  items: [
    { label: "Inicio", href: "/" },
    {
      label: "Eventos",
      items: [
        { label: "Próximos", href: "/eventos" },
        { label: "Archivo", href: "/eventos/archivo" },
      ],
    },
  ],
  searchLabel: "Buscar",
  searchSubmitLabel: "Buscar",
  searchPlaceholder: "Certificaciones",
  menuLabel: "Menú",
  menuTitle: "Capítulo",
} as const;

test("names the chapter header, the nav, the search, and the menu", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain("w-full");
  expect(html).toContain("border-b");
  expect(html).toContain("border-border");
  expect(html).toContain("bg-background");
  expect(html).toMatch(
    /<a(?=[^>]*href="#contenido")(?=[^>]*sr-only)(?=[^>]*focus:not-sr-only)(?=[^>]*text-foreground)[^>]*>Saltar al contenido<\/a>/,
  );
  expect(html).toMatch(
    /<a(?=[^>]*href="\/")(?=[^>]*text-foreground)[^>]*>ISC2 Chapter Spain<\/a>/,
  );
  expect(html).toMatch(
    /<nav(?=[^>]*aria-label="Principal")(?=[^>]*\shidden)(?=[^>]*md:block)[^>]*>/,
  );
  expect(html).toContain('data-slot="link"');
  expect(html).toMatch(/<a(?=[^>]*href="\/")[^>]*>Inicio<\/a>/);
  expect(html).toContain('data-slot="nav-dropdown"');
  expect(html).toContain(">Eventos");
  expect(html).toContain('data-slot="search-field"');
  expect(html).toContain('type="search"');
  expect(html).toContain('name="q"');
  expect(html).toContain('placeholder="Certificaciones"');
  expect(html).toContain(">Buscar</label>");
  expect(html).toMatch(/<button(?=[^>]*type="submit")[^>]*>Buscar<\/button>/);
  expect(html).toMatch(
    /<button(?=[^>]*type="button")(?=[^>]*aria-haspopup="dialog")(?=[^>]*md:hidden)[^>]*>Menú<\/button>/,
  );
  expect(html).toContain("focus-visible:ring-ring");
  const header = html.match(/<header[^>]*>/)?.[0] ?? "";
  expect(header).not.toContain("style=");
  const menu =
    html.match(/<button(?=[^>]*aria-haspopup="dialog")[^>]*>/)?.[0] ?? "";
  expect(menu).not.toContain("style=");
});

test("wraps the desktop row instead of letting the nav cover the search", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  const row = html.match(/<div class="([^"]*flex-row[^"]*)">/);
  expect(row).not.toBeNull();
  const classes = row?.[1]?.split(" ") ?? [];
  expect(classes).toContain("flex-wrap");
  expect(classes).toContain("items-center");
});

test("renders the same header in English", () => {
  const html = renderToStaticMarkup(
    <SiteHeader
      homeHref="/"
      wordmark="ISC2 Chapter Spain"
      skipLabel="Skip to content"
      skipHref="#content"
      navLabel="Main"
      items={[
        { label: "Home", href: "/" },
        {
          label: "Events",
          items: [{ label: "Upcoming", href: "/events" }],
        },
      ]}
      searchLabel="Search"
      searchSubmitLabel="Search"
      searchPlaceholder="Certifications"
      menuLabel="Menu"
      menuTitle="Chapter"
    />,
  );
  expect(html).toContain(">Skip to content</a>");
  expect(html).toContain('href="#content"');
  expect(html).toContain('aria-label="Main"');
  expect(html).toContain(">Home</a>");
  expect(html).toContain(">Events");
  expect(html).toContain(">Search</label>");
  expect(html).toContain(">Menu</button>");
  expect(html).not.toContain("Saltar");
  expect(html).not.toContain("Inicio");
  expect(html).not.toContain("Menú");
  expect(html).not.toContain("Capítulo");
  expect(html).not.toContain("Buscar");
  expect(html).not.toContain("Próximos");
});

test("site header source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "SiteHeader.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Saltar|Inicio|Eventos|Menú|Capítulo|Buscar|Próximos|Skip to content|Upcoming|Home|Menu)["']/,
    );
  }
});
