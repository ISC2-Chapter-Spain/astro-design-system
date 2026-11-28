import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteFooter } from "./SiteFooter";

const chapter = {
  label: "Pie",
  groups: [
    {
      label: "Capítulo",
      links: [
        { label: "Inicio", href: "/" },
        { label: "Contacto", href: "/contacto" },
      ],
    },
    {
      label: "Legal",
      links: [
        { label: "Privacidad", href: "/privacidad" },
        { label: "Aviso legal", href: "/aviso" },
      ],
    },
  ],
  legal: "Capítulo de España",
} as const;

test("names the footer and each link group", () => {
  const html = renderToStaticMarkup(<SiteFooter {...chapter} />);
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toMatch(
    /<footer(?=[^>]*aria-label="Pie")(?=[^>]*w-full)(?=[^>]*border-t)(?=[^>]*border-border)(?=[^>]*bg-background)[^>]*>/,
  );
  expect(html).toContain("flex-wrap");
  expect(html).toContain('aria-label="Capítulo"');
  expect(html).toContain('aria-label="Legal"');
  expect(html.match(/<nav /g)?.length).toBe(2);
  expect(html).toContain('data-slot="link"');
  expect(html).toMatch(
    /<a(?=[^>]*href="\/")(?=[^>]*text-foreground)[^>]*>Inicio<\/a>/,
  );
  expect(html).toMatch(/<a(?=[^>]*href="\/contacto")[^>]*>Contacto<\/a>/);
  expect(html).toMatch(/<a(?=[^>]*href="\/privacidad")[^>]*>Privacidad<\/a>/);
  expect(html).toMatch(/<a(?=[^>]*href="\/aviso")[^>]*>Aviso legal<\/a>/);
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).toContain('data-slot="separator"');
  expect(html).toContain('role="none"');
  expect(html).toContain("bg-border");
  expect(html).toContain("text-muted-foreground");
  expect(html).toContain(">Capítulo de España<");
  const footer = html.match(/<footer[^>]*>/)?.[0] ?? "";
  expect(footer).not.toContain("style=");
  const rule =
    html.match(/<div(?=[^>]*data-slot="separator")[^>]*>/)?.[0] ?? "";
  expect(rule).not.toContain("style=");
});

test("renders the same footer in English", () => {
  const html = renderToStaticMarkup(
    <SiteFooter
      label="Footer"
      groups={[
        {
          label: "Chapter",
          links: [
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact" },
          ],
        },
        {
          label: "Policies",
          links: [{ label: "Privacy", href: "/privacy" }],
        },
      ]}
      legal="ISC2 Chapter Spain"
    />,
  );
  expect(html).toContain('aria-label="Footer"');
  expect(html).toContain('aria-label="Chapter"');
  expect(html).toContain('aria-label="Policies"');
  expect(html).toContain(">Home</a>");
  expect(html).toContain(">Contact</a>");
  expect(html).toContain(">Privacy</a>");
  expect(html).toContain(">ISC2 Chapter Spain<");
  expect(html).not.toContain("Pie");
  expect(html).not.toContain("Capítulo");
  expect(html).not.toContain("Inicio");
  expect(html).not.toContain("Contacto");
  expect(html).not.toContain("Privacidad");
  expect(html).not.toContain("Aviso");
});

test("site footer source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "SiteFooter.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Pie|Capítulo|Inicio|Contacto|Privacidad|Aviso|Footer|Home|Privacy|Contact|Policies)["']/,
    );
  }
});
