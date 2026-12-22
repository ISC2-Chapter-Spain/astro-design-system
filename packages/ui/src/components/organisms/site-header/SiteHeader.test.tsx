// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeader } from "./SiteHeader";
import type { SiteHeaderItem, SiteHeaderProps } from "./types";
import { siteHeaderSearchBodyClass, siteHeaderVariants } from "./types";

const logo = {
  logoSrc: "/brand/chapter-lockup.svg",
  logoAlt: "ISC2 Chapter Spain",
};

const searchGuidance = {
  tipsLabel: "Prueba lo siguiente",
  tips: ["Revisa la ortografía."],
  recommendedLabel: "ISC2 recomienda",
  recommended: [{ label: "Certificaciones ISC2", href: "/certificaciones" }],
  quickLabel: "Acceso rápido",
  quickLinks: [{ label: "Mis cursos", href: "/cursos" }],
} as const;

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
  searchCloseLabel: "Cerrar búsqueda",
  searchGuidance,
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
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(1);
  expect(host.querySelectorAll("[role='menu']")).toHaveLength(0);
  expect(triggers[0]?.getAttribute("aria-expanded")).toBe("true");
  flushSync(() => {
    triggers[1]?.click();
  });
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(1);
  expect(triggers[0]?.getAttribute("aria-expanded")).toBe("false");
  expect(triggers[1]?.getAttribute("aria-expanded")).toBe("true");
  const openLink = document.querySelector<HTMLElement>(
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
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(0);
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

test("the card keeps only a narrow search trigger and no inline search", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  expect(html).not.toContain('data-slot="search-field"');
  expect(html).not.toContain("<search");
  expect(html).not.toContain('data-slot="site-search-form"');
  const buttons = [...html.matchAll(/<button[^>]*>/g)].map((match) => match[0]);
  const searchTrigger = buttons.find((button) =>
    button.includes('data-slot="site-header-search-trigger"'),
  );
  const menuTrigger = buttons.find((button) =>
    button.includes('aria-label="Menú"'),
  );
  expect(searchTrigger).toBeDefined();
  expect(searchTrigger).toContain('type="button"');
  expect(searchTrigger).toContain('aria-label="Buscar"');
  expect(searchTrigger).toContain('aria-expanded="false"');
  expect(searchTrigger).toContain("size-9");
  expect(searchTrigger).toContain("justify-center");
  expect(searchTrigger).toContain("focus-visible:ring-ring");
  expect(searchTrigger).toContain("md:hidden");
  expect(searchTrigger).toContain("font-medium");
  expect(searchTrigger).toContain("transition-none");
  expect(searchTrigger).toContain("hover:rounded-sm!");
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
  expect(html).not.toContain(">Buscar</span>");
});

test("the search trigger takes its own accessible name when supplied", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} searchTriggerLabel="Abrir búsqueda" />,
  );
  const cardTrigger =
    html.match(
      /<button[^>]*data-slot="site-header-search-trigger"[^>]*>/,
    )?.[0] ?? "";
  expect(cardTrigger).toContain('aria-label="Abrir búsqueda"');
  const stripTrigger =
    html.match(
      /<button[^>]*data-slot="site-header-utility-search"[^>]*>/,
    )?.[0] ?? "";
  expect(stripTrigger).toContain('aria-label="Abrir búsqueda"');
});

test("the props type requires the search guidance", () => {
  // @ts-expect-error searchGuidance is required on SiteHeaderProps
  const props: SiteHeaderProps = { ...chapter, searchGuidance: undefined };
  expect(props).toBeDefined();
});

test("the props type requires the utility strip", () => {
  // @ts-expect-error utility is required on SiteHeaderProps
  const props: SiteHeaderProps = { ...chapter, utility: undefined };
  expect(props).toBeDefined();
});

test("the props type requires the search close label", () => {
  // @ts-expect-error searchCloseLabel is required on SiteHeaderProps
  const props: SiteHeaderProps = { ...chapter, searchCloseLabel: undefined };
  expect(props).toBeDefined();
});

test("the close control renders only the caller's close label", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      // @ts-expect-error searchCloseLabel is required on SiteHeaderProps
      <SiteHeader {...chapter} searchCloseLabel={undefined} />,
    );
  });
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-trigger"]',
  );
  if (!trigger) {
    throw new Error("Search trigger did not render.");
  }
  flushSync(() => {
    trigger.click();
  });
  const panel = host.querySelector('[data-slot="site-header-search"]');
  const close = panel?.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-close"]',
  );
  expect(close?.textContent).toBe("");
  expect(panel?.textContent).not.toContain("Abrir búsqueda");
  expect(panel?.textContent).not.toContain("Buscar");
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(trigger.getAttribute("aria-label")).toBe("Buscar");
  root.unmount();
  host.remove();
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
      searchCloseLabel="Close search"
      searchGuidance={searchGuidance}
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
  expect(html).toContain('aria-label="Search"');
  expect(html).toContain('aria-label="Menu"');
  expect(html).not.toContain("Saltar");
  expect(html).not.toContain("Inicio");
  expect(html).not.toContain("Menú");
  expect(html).not.toContain("Capítulo");
  expect(html).not.toContain("Buscar");
  expect(html).not.toContain("Próximos");
});

test("the open grouped panel renders inside the header card in its flow", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<SiteHeader {...chapter} />);
  });
  const header = host.querySelector<HTMLElement>(
    'header[data-slot="site-header"]',
  );
  const body = header?.querySelector<HTMLElement>(
    '[data-slot="site-header-search-body"]',
  );
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="nav-dropdown-trigger"]',
  );
  flushSync(() => {
    trigger?.click();
  });
  const panel = document.querySelector<HTMLElement>("[data-variant='mega']");
  expect(panel).not.toBeNull();
  expect(header?.contains(panel as Node)).toBe(true);
  expect(body?.contains(panel as Node)).toBe(true);
  expect(panel?.className).not.toContain("absolute");
  expect(panel?.style.top).toBe("");
  const slot = panel?.parentElement;
  expect(slot?.getAttribute("data-slot")).toBe("site-header-menu-slot");
  expect(slot?.className.split(" ")).toEqual(
    expect.arrayContaining(["hidden", "md:block"]),
  );
  expect(
    document.querySelector('[data-slot="site-header-menu-container"]'),
  ).toBeNull();
  expect(header?.querySelector("nav")).not.toBeNull();
  const link = panel?.querySelector<HTMLElement>(
    '[data-slot="site-header-menu-link"]',
  );
  link?.focus();
  flushSync(() => {
    link?.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
      }),
    );
  });
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(0);
  expect(document.activeElement).toBe(trigger);
  root.unmount();
  host.remove();
});

test("closing the grouped panel restores the closed header markup", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<SiteHeader {...chapter} />);
  });
  const header = host.querySelector<HTMLElement>(
    'header[data-slot="site-header"]',
  );
  const closedMarkup = header?.innerHTML;
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="nav-dropdown-trigger"]',
  );
  flushSync(() => {
    trigger?.click();
  });
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(1);
  flushSync(() => {
    trigger?.click();
  });
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(0);
  expect(header?.innerHTML).toBe(closedMarkup);
  root.unmount();
  host.remove();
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
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(1);
  expect(host.querySelectorAll("[role='menu']")).toHaveLength(0);
  expect(host.querySelectorAll("[role='menuitem']")).toHaveLength(0);
  const megaPanel = document.querySelector<HTMLElement>(
    "[data-variant='mega']",
  );
  expect(megaPanel?.className).not.toContain("absolute");
  const megaContainer = megaPanel?.parentElement;
  expect(megaContainer?.getAttribute("data-slot")).toBe(
    "site-header-menu-slot",
  );
  expect(
    host
      .querySelector('header[data-slot="site-header"]')
      ?.contains(megaPanel as Node),
  ).toBe(true);
  expect(
    document.querySelector('[data-slot="site-header-menu-container"]'),
  ).toBeNull();
  expect(
    document.querySelector('[data-slot="site-header-menu-title"]')?.textContent,
  ).toBe("Sobre ISC2");
  expect(
    [
      ...document.querySelectorAll('[data-slot="site-header-menu-heading"]'),
    ].map((heading) => heading.textContent),
  ).toEqual(["Nuestra asociación", "Programas"]);
  const panel = document.querySelector("section[aria-labelledby]");
  expect(panel?.getAttribute("aria-labelledby")).toBe(
    triggers[1]?.getAttribute("id"),
  );
  const links = [
    ...document.querySelectorAll<HTMLAnchorElement>(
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
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(0);
  expect(document.activeElement).toBe(triggers[1]);

  flushSync(() => {
    triggers[1]?.click();
  });
  outside.focus();
  flushSync(() => {
    outside.dispatchEvent(new Event("pointerdown", { bubbles: true }));
  });
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(0);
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

function field(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;
  setter?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

test("the open search panel replaces the card body and carries the guidance", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<SiteHeader {...chapter} />);
  });
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-trigger"]',
  );
  if (!trigger) {
    throw new Error("Search trigger did not render.");
  }
  flushSync(() => {
    trigger.click();
  });
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  const header = host.querySelector("header");
  const panel = header?.className ?? "";
  expect(panel).not.toContain("overflow-y-auto");
  expect(panel).not.toContain("sm:max-h-[calc(100vh-3rem)]");
  expect(panel).toContain("max-sm:h-dvh");
  expect(panel).toContain("max-sm:rounded-none");
  expect(panel).toContain("top-6");
  expect(panel).toContain("left-4");
  expect(panel).toContain("right-4");
  expect(panel).not.toContain("sm:left-8");
  expect(panel).not.toContain("sm:right-8");
  const body = host.querySelector<HTMLElement>(
    '[data-slot="site-header-search-body"]',
  );
  expect(body?.className).toContain("overflow-y-auto");
  expect(body?.className).toContain("sm:max-h-[calc(100vh-3rem)]");
  expect(body?.className).toContain("max-sm:h-full");
  expect(
    body?.querySelector('[data-slot="site-header-search"]'),
  ).not.toBeNull();

  const section = host.querySelector('[data-slot="site-header-search"]');
  expect(section).not.toBeNull();
  const form = section?.querySelector<HTMLFormElement>('form[role="search"]');
  expect(form?.getAttribute("aria-label")).toBe("Buscar");
  const input = form?.querySelector<HTMLInputElement>("input");
  expect(input?.getAttribute("type")).toBe("text");
  expect(input?.getAttribute("enterkeyhint")).toBe("search");
  expect(input?.getAttribute("autocomplete")).toBe("off");
  expect(input?.getAttribute("autocorrect")).toBe("off");
  expect(input?.getAttribute("autocapitalize")).toBe("off");
  expect(input?.getAttribute("spellcheck")).toBe("false");
  expect(input?.getAttribute("maxlength")).toBe("512");
  expect(input?.getAttribute("placeholder")).toBe("Certificaciones");
  expect(input?.getAttribute("aria-label")).toBe("Buscar");
  expect(input?.className).toContain("h-14");
  expect(input?.className).toContain("rounded-md");
  expect(input?.className).toContain("pl-12");
  expect(input?.className).toContain("border-border");
  expect(input?.className).toContain("focus-visible:ring-ring");
  expect(input?.className).toContain("border-border!");
  expect(input?.className).toContain("bg-background!");
  expect(input?.className).toContain("text-base!");
  expect(input?.className).toContain("focus-visible:border-border!");
  expect(input?.getAttribute("data-slot")).toBe("site-header-search-input");
  expect(input?.className).toContain("transition-colors");
  const submit = form?.querySelector<HTMLButtonElement>(
    'button[type="submit"]',
  );
  expect(submit?.getAttribute("aria-label")).toBe("Buscar");
  expect(submit?.className).toContain("absolute");
  expect(submit?.className).toContain("font-medium");
  expect(submit?.className).toContain("size-12!");
  expect(submit?.className).toContain("hover:rounded-md!");
  const close = section?.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-close"]',
  );
  expect(close?.textContent).toBe("Cerrar búsqueda");
  expect(close?.getAttribute("type")).toBe("button");
  expect(close?.className).toContain("font-medium");
  expect(close?.className).toContain("font-normal");
  expect(close?.className).toContain("px-3!");
  expect(close?.className).toContain("hover:rounded-md!");
  expect(section?.textContent).not.toContain("Abrir búsqueda");

  const regions = [
    ...host.querySelectorAll<HTMLElement>(
      '[data-slot="search-guidance"] section[aria-labelledby]',
    ),
  ];
  expect(regions).toHaveLength(3);
  expect(
    regions.map(
      (region) =>
        document.getElementById(region.getAttribute("aria-labelledby") ?? "")
          ?.textContent,
    ),
  ).toEqual(["Prueba lo siguiente", "ISC2 recomienda", "Acceso rápido"]);
  expect(
    host.querySelectorAll('nav[aria-label="Principal"]').length,
  ).toBeGreaterThanOrEqual(1);
  expect(host.querySelectorAll("header")).toHaveLength(1);
  root.unmount();
  host.remove();
});

test("opening moves focus into the field and Escape returns it to the opener", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<SiteHeader {...chapter} searchCloseLabel="Cerrar búsqueda" />);
  });
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-trigger"]',
  );
  if (!trigger) {
    throw new Error("Search trigger did not render.");
  }
  flushSync(() => {
    trigger.click();
  });
  const input = host.querySelector<HTMLInputElement>(
    '[data-slot="site-header-search-input"]',
  );
  expect(document.activeElement).toBe(input);
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(host.querySelector('[data-slot="site-header-search"]')).toBeNull();
  expect(document.activeElement).toBe(trigger);

  const stripTrigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-utility-search"]',
  );
  if (!stripTrigger) {
    throw new Error("Strip search trigger did not render.");
  }
  flushSync(() => {
    stripTrigger.click();
  });
  expect(document.activeElement).toBe(
    host.querySelector('[data-slot="site-header-search-input"]'),
  );
  const close = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-close"]',
  );
  expect(close?.textContent).toBe("Cerrar búsqueda");
  flushSync(() => {
    close?.click();
  });
  expect(host.querySelector('[data-slot="site-header-search"]')).toBeNull();
  expect(document.activeElement).toBe(stripTrigger);
  root.unmount();
  host.remove();
});

test("submitting trims the query, calls onSearch once and keeps the panel open", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const queries: string[] = [];
  flushSync(() => {
    root.render(
      <SiteHeader
        {...chapter}
        onSearch={(next) => {
          queries.push(next);
        }}
      />,
    );
  });
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-trigger"]',
  );
  flushSync(() => {
    trigger?.click();
  });
  const input = host.querySelector<HTMLInputElement>(
    '[data-slot="site-header-search-input"]',
  );
  const form = host.querySelector<HTMLFormElement>('form[role="search"]');
  if (!input || !form) {
    throw new Error("Search panel did not open.");
  }
  flushSync(() => {
    field(input, "   ");
  });
  flushSync(() => {
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
  });
  expect(queries).toEqual([]);
  flushSync(() => {
    field(input, "  cissp  ");
  });
  flushSync(() => {
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
  });
  expect(queries).toEqual(["cissp"]);
  expect(host.querySelector('[data-slot="site-header-search"]')).not.toBeNull();
  root.unmount();
  host.remove();
});

test("opening a navigation menu closes the search panel first", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<SiteHeader {...chapter} />);
  });
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-trigger"]',
  );
  flushSync(() => {
    trigger?.click();
  });
  expect(host.querySelector('[data-slot="site-header-search"]')).not.toBeNull();
  const navTrigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="nav-dropdown-trigger"]',
  );
  flushSync(() => {
    navTrigger?.click();
  });
  expect(host.querySelector('[data-slot="site-header-search"]')).toBeNull();
  expect(document.querySelectorAll("[data-variant='mega']")).toHaveLength(1);
  root.unmount();
  host.remove();
});

test("the utility strip stays visible while the search panel is open", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<SiteHeader {...chapter} />);
  });
  const closed = host.querySelector<HTMLElement>(
    '[data-slot="site-header-utility"]',
  );
  const closedClasses = closed?.className.split(" ") ?? [];
  expect(closedClasses).toContain("-top-6");
  expect(closedClasses).toContain("-left-4");
  expect(closedClasses).toContain("-right-4");
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-trigger"]',
  );
  if (!trigger) {
    throw new Error("Search trigger did not render.");
  }
  flushSync(() => {
    trigger.click();
  });
  const strip = host.querySelector<HTMLElement>(
    '[data-slot="site-header-utility"]',
  );
  expect(strip).not.toBeNull();
  const classes = strip?.className.split(" ") ?? [];
  const hiding = classes.filter((entry) => /(^|:)hidden$/.test(entry));
  expect(hiding).toEqual([]);
  expect(classes).toContain("max-sm:top-0");
  expect(classes).toContain("max-sm:left-0");
  expect(classes).toContain("max-sm:right-0");
  expect(classes).toContain("sm:left-auto");
  expect(classes).toContain("sm:right-4");
  expect(
    host.querySelector('[data-slot="site-header-utility-register"]'),
  ).not.toBeNull();
  expect(
    host.querySelector('[data-slot="site-header-utility-search"]'),
  ).not.toBeNull();
  root.unmount();
  host.remove();
});

test("the open panel is full-bleed below sm and capped from sm up", () => {
  const open = siteHeaderVariants({ searchOpen: true }).split(" ");
  expect(open).not.toContain("overflow-y-auto");
  expect(open).not.toContain("sm:max-h-[calc(100vh-3rem)]");
  expect(open).toContain("max-sm:h-dvh");
  expect(open).toContain("max-sm:rounded-none");
  expect(open).toContain("max-sm:mx-0");
  expect(open).toContain("max-sm:top-0");
  const openBody = siteHeaderSearchBodyClass.split(" ");
  expect(openBody).toContain("overflow-y-auto");
  expect(openBody).toContain("sm:max-h-[calc(100vh-3rem)]");
  expect(openBody).toContain("max-sm:h-full");
  expect(open).toContain("top-6");
  expect(open).toContain("left-4");
  expect(open).toContain("right-4");
  expect(open).toContain("rounded-lg");
  expect(open).not.toContain("bg-background/90");
  const stickyOpen = siteHeaderVariants({
    sticky: true,
    searchOpen: true,
  }).split(" ");
  expect(stickyOpen).toContain("sticky");
  expect(stickyOpen).toContain("max-sm:h-dvh");
});

test("the brand link and the logo image render through the atoms", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  const anchor =
    html.match(/<a[^>]*data-slot="site-header-logo"[^>]*>/)?.[0] ?? "";
  const anchorTokens = (anchor.match(/class="([^"]*)"/)?.[1] ?? "").split(" ");
  expect(anchor).toContain("underline-offset-4");
  expect(anchorTokens).toContain("text-inherit!");
  expect(anchorTokens).toContain("inline-flex");
  expect(anchorTokens).not.toContain("underline");
  const image = html.match(/<img[^>]*data-slot="image"[^>]*>/)?.[0] ?? "";
  const imageTokens = (image.match(/class="([^"]*)"/)?.[1] ?? "").split(" ");
  expect(image).toContain('src="/brand/chapter-lockup.svg"');
  expect(image).toContain('alt="ISC2 Chapter Spain"');
  expect(image).toContain('loading="eager"');
  expect(image).toContain('decoding="async"');
  expect(imageTokens).toEqual(
    expect.arrayContaining([
      "block",
      "max-w-full",
      "h-7",
      "w-auto",
      "max-w-none!",
    ]),
  );
});

test("the desktop destination links render through the Link atom", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  const link =
    html.match(/<a[^>]*data-slot="site-header-link"[^>]*>/)?.[0] ?? "";
  const tokens = (link.match(/class="([^"]*)"/)?.[1] ?? "").split(" ");
  expect(tokens).toEqual(
    expect.arrayContaining([
      "rounded-sm",
      "underline-offset-4",
      "transition-colors",
      "text-inherit!",
    ]),
  );
  expect(tokens).not.toContain("underline");
});

test("the header ships no raw button and no raw input", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of [
    "SiteHeader.tsx",
    "SiteHeaderUtility.tsx",
    "SiteHeaderMobilePanel.tsx",
  ]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/<button[\s>]/);
    expect(text, file).not.toMatch(/<input[\s>]/);
  }
});

test("the header ships no raw anchor and no raw image", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of [
    "SiteHeader.tsx",
    "SiteHeaderUtility.tsx",
    "SiteHeaderBrand.tsx",
    "SiteHeaderMobilePanel.tsx",
  ]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/<a[\s>]/);
    expect(text, file).not.toMatch(/<img[\s>]/);
  }
});
