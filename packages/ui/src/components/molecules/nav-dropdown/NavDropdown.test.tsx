import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { NavDropdown } from "./NavDropdown";

const events = {
  label: "Eventos",
  items: [
    { label: "Próximos", href: "/eventos" },
    { label: "Archivo", href: "/eventos/archivo" },
  ],
};

test("renders a named navigation trigger", () => {
  const html = renderToStaticMarkup(<NavDropdown {...events} />);
  expect(html).toContain('data-slot="nav-dropdown"');
  expect(html).toContain('data-slot="navigation-menu"');
  expect(html).toContain("<nav");
  expect(html).toContain('aria-label="Eventos"');
  expect(html).toContain("Eventos");
  expect(html).toContain('aria-haspopup="menu"');
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).toContain("hover:bg-accent");
  const button = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(button).not.toContain("style=");
});

test("shows exactly one disclosure caret", () => {
  const html = renderToStaticMarkup(<NavDropdown {...events} />);
  const marks = html.match(/<svg/g) ?? [];
  expect(marks).toHaveLength(1);
  expect(html).toContain('data-slot="dropdown-menu-caret"');
});

test("uses the caller copy for English", () => {
  const html = renderToStaticMarkup(
    <NavDropdown
      label="Events"
      items={[
        { label: "Upcoming", href: "/events" },
        { label: "Archive", href: "/events/archive" },
      ]}
    />,
  );
  expect(html).toContain('aria-label="Events"');
  expect(html).toContain("Events");
  expect(html).not.toContain("Eventos");
});

test("nav dropdown source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "NavDropdown.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Eventos|Próximos|Archivo|Upcoming|Archive)["']/,
    );
  }
});
