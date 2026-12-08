import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeader } from "./SiteHeader";

const logo = {
  logoSrc: "/brand/chapter-lockup.svg",
  logoAlt: "ISC2 Chapter Spain",
};

const chapter = {
  homeHref: "/",
  wordmark: "ISC2 Chapter Spain",
  ...logo,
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

test("links the chapter logo to the home destination", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  expect(html).toContain('data-slot="site-header"');
  expect(html).toMatch(
    /<a(?=[^>]*data-slot="site-header-logo")(?=[^>]*href="\/")(?=[^>]*focus-visible:ring-ring)[^>]*>/,
  );
  expect(html).toMatch(
    /<img(?=[^>]*src="\/brand\/chapter-lockup\.svg")(?=[^>]*alt="ISC2 Chapter Spain")(?=[^>]*h-7)(?=[^>]*w-auto)[^>]*>/,
  );
});

test("falls back to the wordmark when the caller supplies no logo", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} logoSrc={undefined} logoAlt={undefined} />,
  );
  expect(html).not.toContain("<img");
  expect(html).not.toContain('data-slot="site-header-logo"');
  expect(html).toMatch(
    /<a(?=[^>]*href="\/")(?=[^>]*text-foreground)[^>]*>ISC2 Chapter Spain<\/a>/,
  );
});

test("names a decorative logo link after the wordmark", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} logoAlt={undefined} />,
  );
  expect(html).toMatch(
    /<img(?=[^>]*src="\/brand\/chapter-lockup\.svg")(?=[^>]*alt="ISC2 Chapter Spain")[^>]*>/,
  );
});

test("puts the skip link first and keeps it visually hidden until focus", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  expect(html).toMatch(
    /<a(?=[^>]*href="#contenido")(?=[^>]*sr-only)(?=[^>]*focus:not-sr-only)(?=[^>]*text-foreground)[^>]*>Saltar al contenido<\/a>/,
  );
  const anchors = html.match(/<a[\s>]/g) ?? [];
  expect(anchors.length).toBeGreaterThan(1);
  expect(html.indexOf('href="#contenido"')).toBeLessThan(
    html.indexOf('data-slot="site-header-logo"'),
  );
});

test("gives the desktop links the same fill as the menu triggers", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  expect(html).toMatch(
    /<nav(?=[^>]*aria-label="Principal")(?=[^>]*\shidden)(?=[^>]*md:block)[^>]*>/,
  );
  const link =
    html.match(/<a[^>]*data-slot="site-header-link"[^>]*>/)?.[0] ?? "";
  expect(link).toContain('href="/"');
  expect(link).toContain("hover:bg-accent");
  expect(link).toContain("hover:text-accent-foreground");
  expect(link).toContain("rounded-sm");
  expect(link).toContain("focus-visible:ring-ring");
  expect(html).toContain('data-slot="nav-dropdown"');
  expect(html).toContain(">Eventos");
  expect(html.match(/data-slot="dropdown-menu-caret"/g)?.length).toBe(1);
});

test("hides the search field and shows icon controls on narrow viewports", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  const field = html.match(/<search[^>]*>/)?.[0] ?? "";
  expect(field).toContain('data-slot="search-field"');
  expect(html).toMatch(
    /<div(?=[^>]*ml-auto)(?=[^>]*md:hidden)[^>]*>\s*<button/,
  );
  const buttons = [...html.matchAll(/<button[^>]*>/g)].map((match) => match[0]);
  const searchTrigger = buttons.find((button) =>
    button.includes('aria-label="Buscar"'),
  );
  const menuTrigger = buttons.find((button) =>
    button.includes('aria-label="Menú"'),
  );
  expect(searchTrigger).toBeDefined();
  expect(searchTrigger).toContain('type="button"');
  expect(searchTrigger).toContain('aria-haspopup="dialog"');
  expect(searchTrigger).toContain("h-9");
  expect(searchTrigger).toContain("w-9");
  expect(searchTrigger).toContain("focus-visible:ring-ring");
  expect(searchTrigger).not.toContain(">Buscar</button>");
  expect(menuTrigger).toBeDefined();
  expect(menuTrigger).toContain('aria-haspopup="dialog"');
  expect(menuTrigger).not.toContain(">Menú</button>");
  expect(html).toContain('data-slot="site-header-search-icon"');
  expect(html).toContain('data-slot="site-header-menu-icon"');
  expect(html).toMatch(
    /<svg(?=[^>]*data-slot="site-header-search-icon")(?=[^>]*aria-hidden="true")[^>]*>/,
  );
  expect(html).toMatch(
    /<svg(?=[^>]*data-slot="site-header-menu-icon")(?=[^>]*aria-hidden="true")[^>]*>/,
  );
  expect(html.match(/<svg/g)?.length).toBeGreaterThanOrEqual(3);
});

test("the search trigger takes its own accessible name when supplied", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} searchTriggerLabel="Abrir búsqueda" />,
  );
  const buttons = [...html.matchAll(/<button[^>]*>/g)].map((match) => match[0]);
  expect(
    buttons.some((button) => button.includes('aria-label="Abrir búsqueda"')),
  ).toBe(true);
});

test("renders the same header in English", () => {
  const html = renderToStaticMarkup(
    <SiteHeader
      homeHref="/"
      logoSrc="/brand/chapter-lockup.svg"
      logoAlt="ISC2 Chapter Spain"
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
  expect(html).toContain('aria-label="Menu"');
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
