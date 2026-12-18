// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeader } from "./SiteHeader";
import type { SiteHeaderItem, SiteHeaderProps } from "./types";
import { siteHeaderVariants } from "./types";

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
      title: "Eventos",
      columns: [
        {
          heading: "Calendario",
          items: [
            { label: "Próximos", href: "/eventos" },
            { label: "Archivo", href: "/eventos/archivo" },
          ],
        },
      ],
    },
  ],
  searchLabel: "Buscar",
  searchSubmitLabel: "Buscar",
  searchPlaceholder: "Certificaciones",
  menuLabel: "Menú",
  menuTitle: "Capítulo",
  utility: {
    registerLink: { label: "Inscríbete al examen", href: "/examenes" },
    searchLabel: "Abrir búsqueda",
    signInLink: { label: "Acceder", href: "/acceso" },
    currencyLabel: "Moneda",
    currency: "usd",
    currencyOptions: [{ value: "usd", label: "USD $" }],
    cartLabel: "Carrito",
  },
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
  expect(html.match(/data-slot="nav-dropdown-caret"/g)?.length).toBe(1);
});

test("opens one navigation panel at a time across the bar", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <SiteHeader
        {...chapter}
        items={[
          {
            label: "Eventos",
            title: "Eventos",
            columns: [{ items: [{ label: "Próximos", href: "/eventos" }] }],
          },
          {
            label: "Capítulo",
            title: "Capítulo",
            columns: [{ items: [{ label: "Contacto", href: "/contacto" }] }],
          },
        ]}
      />,
    );
  });
  const triggers = [
    ...host.querySelectorAll<HTMLButtonElement>(
      '[data-slot="nav-dropdown-trigger"]',
    ),
  ];
  expect(triggers).toHaveLength(2);
  expect(
    triggers.filter(
      (trigger) => trigger.getAttribute("aria-haspopup") !== null,
    ),
  ).toHaveLength(0);
  flushSync(() => {
    triggers[0]?.click();
  });
  expect(host.querySelectorAll("[data-variant='mega']")).toHaveLength(1);
  expect(host.querySelectorAll("[role='menu']")).toHaveLength(0);
  expect(triggers[0]?.getAttribute("aria-expanded")).toBe("true");
  flushSync(() => {
    triggers[1]?.click();
  });
  expect(host.querySelectorAll("[data-variant='mega']")).toHaveLength(1);
  expect(triggers[0]?.getAttribute("aria-expanded")).toBe("false");
  expect(triggers[1]?.getAttribute("aria-expanded")).toBe("true");
  const openLink = host.querySelector<HTMLElement>(
    '[data-slot="site-header-menu-link"]',
  );
  openLink?.focus();
  flushSync(() => {
    openLink?.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
      }),
    );
  });
  expect(host.querySelectorAll("[data-variant='mega']")).toHaveLength(0);
  expect(document.activeElement).toBe(triggers[1]);
  root.unmount();
  host.remove();
});

test("renders the bar as an inset floating card with a blurred narrow surface", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  const header = html.match(/<header[^>]*>/)?.[0] ?? "";
  expect(header).toContain("absolute");
  expect(header).toContain("top-6");
  expect(header).toContain("left-4");
  expect(header).toContain("right-4");
  expect(header).not.toContain("sm:left-8");
  expect(header).not.toContain("sm:right-8");
  expect(header).toContain("rounded-lg");
  expect(header).toContain("shadow-md");
  expect(header).toContain("bg-background/90");
  expect(header).toContain("backdrop-blur-md");
  expect(header).toContain("sm:bg-background");
  expect(header).toContain("py-5");
  expect(header).toContain("lg:p-8");
  expect(header).not.toContain("border-b");
  expect(header).not.toContain("w-full");
});

test("sticky keeps the card in flow and clears the iOS safe area", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} sticky />);
  const header = html.match(/<header[^>]*>/)?.[0] ?? "";
  expect(header).toContain("sticky");
  expect(header).toContain("top-[calc(env(safe-area-inset-top)+1.5rem)]");
  expect(header).toContain("mx-4");
  expect(header).not.toContain("sm:mx-8");
  expect(header).toContain("my-6");
  expect(header).not.toContain("absolute");
  expect(header).toContain("rounded-lg");
  expect(header).toContain("sm:bg-background");
});

test("removes the inline desktop search and shows the icon controls", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  expect(html).not.toContain('data-slot="search-field"');
  expect(html).not.toContain("<search");
  expect(html).toMatch(
    /<div(?=[^>]*ml-auto)(?=[^>]*gap-6)[^>]*>\s*<div[^>]*data-slot="site-search-form"/,
  );
  const buttons = [...html.matchAll(/<button[^>]*>/g)].map((match) => match[0]);
  const searchTrigger = buttons.find((button) =>
    button.includes('data-slot="site-search-form-trigger"'),
  );
  const menuTrigger = buttons.find((button) =>
    button.includes('aria-label="Menú"'),
  );
  expect(searchTrigger).toBeDefined();
  expect(searchTrigger).toContain('type="button"');
  expect(searchTrigger).toContain('aria-expanded="false"');
  expect(searchTrigger).toContain("size-9");
  expect(searchTrigger).toContain("justify-center");
  expect(searchTrigger).toContain("focus-visible:ring-ring");
  expect(searchTrigger).not.toContain("md:hidden");
  expect(menuTrigger).toBeDefined();
  expect(menuTrigger).toContain('aria-haspopup="dialog"');
  expect(menuTrigger).toContain("md:hidden");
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
  expect(html).toContain(">Buscar</span>");
});

test("the search trigger takes its own accessible name when supplied", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} searchTriggerLabel="Abrir búsqueda" />,
  );
  const buttons = [...html.matchAll(/<button[^>]*>/g)].map((match) => match[0]);
  const cardTrigger = buttons.find((button) =>
    button.includes('data-slot="site-search-form-trigger"'),
  );
  expect(buttons.some((button) => button.includes("size-9"))).toBe(true);
  expect(html).toContain(">Abrir búsqueda</span>");
  expect(cardTrigger).not.toContain("aria-label");
});

test("the props type requires the utility strip", () => {
  // @ts-expect-error utility is required on SiteHeaderProps
  const props: SiteHeaderProps = { ...chapter, utility: undefined };
  expect(props).toBeDefined();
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
          title: "Events",
          columns: [{ items: [{ label: "Upcoming", href: "/events" }] }],
        },
      ]}
      searchLabel="Search"
      searchSubmitLabel="Search"
      searchPlaceholder="Certifications"
      menuLabel="Menu"
      menuTitle="Chapter"
      utility={{
        registerLink: { label: "Register for exam", href: "/exams" },
        searchLabel: "Open search",
        signInLink: { label: "Sign in", href: "/sign-in" },
        currencyLabel: "Currency",
        currency: "usd",
        currencyOptions: [{ value: "usd", label: "USD $" }],
        cartLabel: "Cart",
      }}
    />,
  );
  expect(html).toContain(">Skip to content</a>");
  expect(html).toContain('href="#content"');
  expect(html).toContain('aria-label="Main"');
  expect(html).toContain(">Home</a>");
  expect(html).toContain(">Events");
  expect(html).toContain(">Search</span>");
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
  for (const file of [
    "types.ts",
    "SiteHeader.tsx",
    "SiteHeaderUtility.tsx",
    "SiteHeaderMiniCart.tsx",
    "SiteHeaderIcons.tsx",
  ]) {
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

const about = {
  label: "Sobre ISC2",
  title: "Sobre ISC2",
  columns: [
    {
      heading: "Nuestra asociación",
      items: [{ label: "Quiénes somos", href: "/sobre" }],
    },
    { items: [{ label: "Contacto", href: "/contacto" }] },
    {
      heading: "Programas",
      items: [
        {
          label: "Becas",
          href: "https://www.iamcybersafe.org/s/scholarships",
          external: true,
        },
      ],
    },
  ],
};

test("every menu item opens the grouped panel and no menu widget renders", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const outside = document.createElement("button");
  outside.textContent = "Fuera";
  document.body.append(outside);
  flushSync(() => {
    root.render(
      <SiteHeader
        {...chapter}
        items={[
          {
            label: "Eventos",
            title: "Eventos",
            columns: [{ items: [{ label: "Próximos", href: "/eventos" }] }],
          },
          about,
        ]}
      />,
    );
  });
  const triggers = [
    ...host.querySelectorAll<HTMLButtonElement>(
      '[data-slot="nav-dropdown-trigger"]',
    ),
  ];
  expect(triggers).toHaveLength(2);
  expect(triggers[0]?.getAttribute("aria-haspopup")).toBeNull();
  expect(triggers[1]?.getAttribute("aria-haspopup")).toBeNull();

  flushSync(() => {
    triggers[1]?.click();
  });
  expect(host.querySelectorAll("[data-variant='mega']")).toHaveLength(1);
  expect(host.querySelectorAll("[role='menu']")).toHaveLength(0);
  expect(host.querySelectorAll("[role='menuitem']")).toHaveLength(0);
  const megaPanel =
    host.querySelector("[data-variant='mega']")?.className ?? "";
  expect(megaPanel).toContain("left-4");
  expect(megaPanel).toContain("right-4");
  expect(megaPanel).not.toContain("lg:left-8");
  expect(megaPanel).not.toContain("lg:right-8");
  expect(
    host.querySelector('[data-slot="site-header-menu-title"]')?.textContent,
  ).toBe("Sobre ISC2");
  expect(
    [...host.querySelectorAll('[data-slot="site-header-menu-heading"]')].map(
      (heading) => heading.textContent,
    ),
  ).toEqual(["Nuestra asociación", "Programas"]);
  const panel = host.querySelector("section[aria-labelledby]");
  expect(panel?.getAttribute("aria-labelledby")).toBe(
    triggers[1]?.getAttribute("id"),
  );
  const links = [
    ...host.querySelectorAll<HTMLAnchorElement>(
      '[data-slot="site-header-menu-link"]',
    ),
  ];
  expect(links.map((link) => link.textContent)).toEqual([
    "Quiénes somos",
    "Contacto",
    "Becas",
  ]);

  const firstLink = links[0];
  firstLink?.focus();
  flushSync(() => {
    firstLink?.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
      }),
    );
  });
  expect(host.querySelectorAll("[data-variant='mega']")).toHaveLength(0);
  expect(document.activeElement).toBe(triggers[1]);

  flushSync(() => {
    triggers[1]?.click();
  });
  outside.focus();
  flushSync(() => {
    outside.dispatchEvent(new Event("pointerdown", { bubbles: true }));
  });
  expect(host.querySelectorAll("[data-variant='mega']")).toHaveLength(0);
  expect(document.activeElement).toBe(outside);

  root.unmount();
  host.remove();
  outside.remove();
});

test("the item type rejects a flat items list", () => {
  const flat = {
    label: "Eventos",
    // @ts-expect-error a flat items list is not a SiteHeader menu shape
    items: [{ label: "Próximos", href: "/eventos" }],
  } satisfies SiteHeaderItem;
  expect(flat.label).toBe("Eventos");
});

test("a top-level link marked external opens in a new browsing context", () => {
  const html = renderToStaticMarkup(
    <SiteHeader
      {...chapter}
      items={[
        { label: "Inicio", href: "/" },
        { label: "ISC2", href: "https://www.isc2.org/", external: true },
      ]}
    />,
  );
  const external =
    html.match(/<a[^>]*href="https:\/\/www\.isc2\.org\/"[^>]*>/)?.[0] ?? "";
  expect(external).toContain('data-slot="site-header-link"');
  expect(external).toContain('target="_blank"');
  expect(external).toContain('rel="noopener noreferrer"');
  const internal =
    html.match(
      /<a[^>]*data-slot="site-header-link"[^>]*href="\/"[^>]*>/,
    )?.[0] ?? "";
  expect(internal).not.toContain("target=");
});

test("keeps the card 16 px from each edge at every width", () => {
  const staticClasses = siteHeaderVariants({ sticky: false }).split(" ");
  expect(staticClasses).toContain("left-4");
  expect(staticClasses).toContain("right-4");
  expect(staticClasses).toContain("top-6");
  const stickyClasses = siteHeaderVariants({ sticky: true }).split(" ");
  expect(stickyClasses).toContain("mx-4");
  expect(stickyClasses).toContain("my-6");
  const all = [...staticClasses, ...stickyClasses];
  for (const widened of ["sm:left-8", "sm:right-8", "sm:mx-8"]) {
    expect(all, widened).not.toContain(widened);
  }
});
