// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteHeader } from "./SiteHeader";
import type { SiteHeaderProps } from "./types";
import { siteHeaderNavClass } from "./types";

const guidance = {
  tipsLabel: "Prueba lo siguiente",
  tips: ["Revisa la ortografía e inténtalo de nuevo."],
  recommendedLabel: "ISC2 recomienda",
  recommended: [{ label: "Certificaciones ISC2", href: "#certificaciones" }],
  quickLabel: "Acceso rápido",
  quickLinks: [{ label: "Mis cursos", href: "#cursos" }],
} as const;

const baseProps: SiteHeaderProps = {
  brand: <Link href="/ds">ISC2 Chapter Spain</Link>,
  menus: [
    {
      id: "events",
      label: "Eventos",
      content: (
        <SiteHeaderTextSubmenu
          title="Eventos"
          links={[{ label: "Próximos", href: "#agenda" }]}
        />
      ),
    },
    {
      id: "chapter",
      label: "Capítulo",
      content: (
        <SiteHeaderTextSubmenu
          title="Capítulo"
          links={[{ label: "Inicio", href: "#content" }]}
        />
      ),
    },
  ],
  skipLabel: "Saltar al contenido",
  skipHref: "#content",
  navLabel: "Principal",
  utilityCta: <Link href="#register">Inscríbete al examen</Link>,
  currency: {
    label: "Moneda",
    value: "usd",
    options: [
      { value: "usd", label: "USD $" },
      { value: "eur", label: "EUR €" },
    ],
  },
  cart: {
    count: 2,
    items: [
      {
        id: "cc",
        href: "#cc",
        name: "Kit CC",
        price: "$ 249.00",
        image: { src: "https://placehold.org/160x160", alt: "Kit CC" },
      },
    ],
    subtotal: "$ 249.00",
    taxes: "$ 0.00",
    total: "$ 249.00",
    onRemoveItem: () => {},
    checkout: { href: "#cart" },
  },
  searchLabel: "Abrir búsqueda",
  placeholder: "Buscar en el sitio",
  submitLabel: "Buscar",
  clearLabel: "Limpiar",
  guidanceItems: guidance,
};

function mount(node: React.ReactNode) {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub;
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return {
    host,
    rerender(next: React.ReactNode) {
      flushSync(() => {
        root.render(next);
      });
    },
    cleanup() {
      root.unmount();
      host.remove();
    },
  };
}

function control<T extends HTMLElement>(host: ParentNode, slot: string): T {
  const node = host.querySelector<T>(`[data-slot="${slot}"]`);
  if (!node) {
    throw new Error(`The header did not render ${slot}.`);
  }
  return node;
}

function triggers(host: ParentNode): HTMLButtonElement[] {
  return [
    ...host.querySelectorAll<HTMLButtonElement>(
      '[data-slot="site-header-menu-trigger"]',
    ),
  ];
}

function menus(host: ParentNode): HTMLElement[] {
  return [
    ...host.querySelectorAll<HTMLElement>('[data-slot="site-header-menu"]'),
  ];
}

function searchTrigger(host: ParentNode): HTMLButtonElement {
  return control<HTMLButtonElement>(host, "site-header-utility-search");
}

function searchPanel(host: ParentNode): HTMLElement {
  return control<HTMLElement>(host, "site-search");
}

function press(target: HTMLElement, key: string) {
  target.dispatchEvent(
    new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
  );
}

test("renders the sticky header with the utility bar, the nav and both panels", () => {
  const html = renderToStaticMarkup(<SiteHeader {...baseProps} />);
  const host = document.createElement("div");
  host.innerHTML = html;
  const header = host.firstElementChild as HTMLElement;
  expect(header.tagName).toBe("HEADER");
  expect(header.getAttribute("data-slot")).toBe("site-header");
  const className = header.getAttribute("class") ?? "";
  for (const entry of [
    "sticky",
    "top-0",
    "z-[1001]",
    "w-full",
    "border-b",
    "border-border",
    "bg-background",
  ]) {
    expect(className, entry).toContain(entry);
  }

  const body = control(host, "site-header-body");
  expect(body.classList.contains("relative")).toBe(true);
  const slots = [...body.children].map((child) =>
    child.getAttribute("data-slot"),
  );
  expect(slots[0]).toBe("site-header-utility-bar");
  expect(slots[1]).toBe("site-header-nav");
  expect(slots[2]).toBe("site-search");
  expect(slots.slice(3)).toEqual(["site-header-menu", "site-header-menu"]);

  const bar = control(host, "site-header-utility-bar");
  expect(bar.getAttribute("class")).toContain("absolute");
  expect(
    control(bar, "site-header-utility-bar-surface").getAttribute("class"),
  ).toContain("bg-foreground");
  const row = control(bar, "site-header-utility-bar-row");
  expect(
    [...row.children].map((child) => child.getAttribute("data-slot")),
  ).toEqual([
    "site-header-utility-bar-cta",
    "site-header-utility-bar-search",
    "site-header-utility-bar-cart",
  ]);
  expect(control(bar, "site-header-utility-bar-cta").textContent).toBe(
    "Inscríbete al examen",
  );
  const cartGroup = control(bar, "site-header-utility-bar-cart");
  expect(
    [...cartGroup.children].map((child) => child.getAttribute("data-slot")),
  ).toEqual(["site-header-utility-currency", "site-header-utility-cart"]);

  const nav = control(host, "site-header-nav");
  expect(nav.tagName).toBe("NAV");
  expect(nav.getAttribute("aria-label")).toBe("Principal");
  expect(nav.getAttribute("class")).toBe(siteHeaderNavClass);
  expect(nav.getAttribute("class")).toBe(
    "flex flex-col gap-2 p-8 md:flex-row md:items-center md:gap-6",
  );
  expect(control(nav, "site-header-brand").textContent).toBe(
    "ISC2 Chapter Spain",
  );
  const items = triggers(nav);
  expect(items.map((item) => item.textContent)).toEqual([
    "Eventos",
    "Capítulo",
  ]);
  for (const item of items) {
    expect(item.tagName).toBe("BUTTON");
    expect(item.getAttribute("type")).toBe("button");
    expect(item.getAttribute("aria-expanded")).toBe("false");
    expect(item.querySelector('[data-slot="button-chevron"]')).toBeTruthy();
  }
});

test("renders the skip link first, hidden until it takes focus", () => {
  const html = renderToStaticMarkup(<SiteHeader {...baseProps} />);
  const host = document.createElement("div");
  host.innerHTML = html;
  const skip = host.querySelector<HTMLAnchorElement>("a");
  expect(skip?.textContent).toBe("Saltar al contenido");
  expect(skip?.getAttribute("href")).toBe("#content");
  const className = skip?.getAttribute("class") ?? "";
  expect(className).toContain("sr-only");
  expect(className).toContain("focus:not-sr-only");
});

test("renders the currency select and the mini cart only when the caller passes them", () => {
  const html = renderToStaticMarkup(<SiteHeader {...baseProps} />);
  const host = document.createElement("div");
  host.innerHTML = html;
  const trigger = control(host, "site-header-utility-currency").querySelector(
    '[data-slot="select-trigger"]',
  );
  expect(trigger?.getAttribute("aria-label")).toBe("Moneda");
  expect(trigger?.textContent).toBe("USD $");
  const cartItem = control(host, "site-header-utility-cart");
  expect(
    cartItem.querySelector('[data-slot="site-header-mini-cart"]'),
  ).toBeTruthy();
  expect(
    cartItem
      .querySelector('[data-slot="site-header-mini-cart-trigger"]')
      ?.getAttribute("aria-label"),
  ).toBe("cart 2");
  expect(cartItem.textContent).toContain("Kit CC");

  const bare = renderToStaticMarkup(
    <SiteHeader
      {...baseProps}
      utilityCta={undefined}
      currency={undefined}
      cart={undefined}
      navLabel={undefined}
    />,
  );
  expect(bare).not.toContain('data-slot="site-header-utility-bar-cta"');
  expect(bare).not.toContain('data-slot="site-header-utility-currency"');
  expect(bare).not.toContain('data-slot="site-header-utility-cart"');
  expect(bare).not.toContain('aria-label="Principal"');
  expect(bare).toContain('data-slot="site-header-utility-search"');
});

test("showCart false forwards to the bar and drops the cart group only", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...baseProps} showCart={false} />,
  );
  expect(html).not.toContain('data-slot="site-header-utility-bar-cart"');
  expect(html).not.toContain('data-slot="site-header-utility-currency"');
  expect(html).not.toContain('data-slot="site-header-utility-cart"');
  expect(html).toContain('data-slot="site-header-utility-search"');
  expect(html).toContain("Inscríbete al examen");
});

test("showCart defaults to true and keeps the cart group", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...baseProps} cart={undefined} />,
  );
  expect(html).toContain('data-slot="site-header-utility-bar-cart"');
  expect(html).toContain('data-slot="site-header-utility-currency"');
});

test("the utility bar trigger and the currency trigger read on the dark surface", () => {
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(<SiteHeader {...baseProps} />);
  expect(searchTrigger(host).getAttribute("class")).toContain("text-white-00");
  const currencyTrigger = control(
    host,
    "site-header-utility-currency",
  ).querySelector<HTMLElement>('[data-slot="select-trigger"]');
  expect(currencyTrigger?.getAttribute("class")).toContain("text-white-00");
  expect(
    control(host, "site-header-utility-cart")
      .querySelector('[data-slot="site-header-mini-cart-trigger"]')
      ?.getAttribute("class"),
  ).toContain("text-inherit");
});

test("both panels start closed and keep the header box unchanged", () => {
  const { host, cleanup } = mount(<SiteHeader {...baseProps} />);
  expect(searchPanel(host).hidden).toBe(true);
  expect(searchPanel(host).getAttribute("class")).toContain("absolute");
  expect(searchPanel(host).getAttribute("class")).toContain("top-full");
  for (const panel of menus(host)) {
    expect(panel.hidden).toBe(true);
    expect(panel.getAttribute("class")).toContain("absolute");
    expect(panel.getAttribute("class")).toContain("top-full");
    expect(panel.getAttribute("class")).toContain("hidden");
  }
  expect(searchTrigger(host).getAttribute("aria-label")).toBe("Abrir búsqueda");
  cleanup();
});

test("opening search closes an open menu and marks only the search trigger expanded", () => {
  const { host, cleanup } = mount(<SiteHeader {...baseProps} />);
  const [events, chapter] = triggers(host);
  flushSync(() => {
    events.click();
  });
  expect(events.getAttribute("aria-expanded")).toBe("true");
  expect(menus(host)[0].hidden).toBe(false);

  flushSync(() => {
    searchTrigger(host).click();
  });
  expect(searchTrigger(host).getAttribute("aria-expanded")).toBe("true");
  expect(searchPanel(host).hidden).toBe(false);
  expect(events.getAttribute("aria-expanded")).toBe("false");
  expect(menus(host)[0].hidden).toBe(true);

  flushSync(() => {
    chapter.click();
  });
  expect(searchTrigger(host).getAttribute("aria-expanded")).toBe("false");
  expect(searchPanel(host).hidden).toBe(true);
  expect(chapter.getAttribute("aria-expanded")).toBe("true");
  expect(menus(host)[1].hidden).toBe(false);
  expect(menus(host)[0].hidden).toBe(true);
  cleanup();
});

test("a second click on the open menu trigger closes its panel", () => {
  const { host, cleanup } = mount(<SiteHeader {...baseProps} />);
  const [events] = triggers(host);
  flushSync(() => {
    events.click();
  });
  expect(events.getAttribute("aria-expanded")).toBe("true");
  expect(menus(host)[0].hidden).toBe(false);
  flushSync(() => {
    events.click();
  });
  expect(events.getAttribute("aria-expanded")).toBe("false");
  expect(menus(host)[0].hidden).toBe(true);
  cleanup();
});

test("each trigger opens its own panel and the panels carry the menu label", () => {
  const { host, cleanup } = mount(<SiteHeader {...baseProps} />);
  const panels = menus(host);
  expect(panels.map((panel) => panel.getAttribute("aria-label"))).toEqual([
    "Eventos",
    "Capítulo",
  ]);
  expect(panels[0].textContent).toContain("Próximos");
  expect(panels[1].textContent).toContain("Inicio");
  const [, chapter] = triggers(host);
  flushSync(() => {
    chapter.click();
  });
  expect(menus(host)[1].hidden).toBe(false);
  expect(menus(host)[0].hidden).toBe(true);
  cleanup();
});

test("Escape closes the open menu and resets its trigger", async () => {
  const { host, cleanup } = mount(<SiteHeader {...baseProps} />);
  const [events] = triggers(host);
  flushSync(() => {
    events.click();
  });
  press(document.body, "Escape");
  await new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
  expect(menus(host)[0].hidden).toBe(true);
  expect(events.getAttribute("aria-expanded")).toBe("false");
  cleanup();
});

test("a route change closes the open search panel", async () => {
  const { host, rerender, cleanup } = mount(
    <SiteHeader {...baseProps} routeKey="/ds/quiz" />,
  );
  flushSync(() => {
    searchTrigger(host).click();
  });
  expect(searchPanel(host).hidden).toBe(false);
  rerender(<SiteHeader {...baseProps} routeKey="/ds/contact" />);
  await new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
  expect(searchPanel(host).hidden).toBe(true);
  expect(searchTrigger(host).getAttribute("aria-expanded")).toBe("false");
  cleanup();
});

test("uses the caller copy for English", () => {
  const html = renderToStaticMarkup(
    <SiteHeader
      {...baseProps}
      brand={<Link href="/ds/en">ISC2 Chapter Spain</Link>}
      menus={[
        {
          id: "events",
          label: "Events",
          content: (
            <SiteHeaderTextSubmenu
              title="Events"
              links={[{ label: "Upcoming", href: "#upcoming" }]}
            />
          ),
        },
      ]}
      skipLabel="Skip to content"
      navLabel="Main"
      utilityCta={<Link href="#register">Register for exam</Link>}
      currency={{
        label: "Currency",
        value: "eur",
        options: [{ value: "eur", label: "EUR €" }],
      }}
      searchLabel="Open search"
      placeholder="Search the site"
      submitLabel="Search"
    />,
  );
  expect(html).toContain("Skip to content");
  expect(html).toContain(">Events<");
  expect(html).toContain("Open search");
  expect(html).toContain("EUR €");
  expect(html).not.toContain("Saltar al contenido");
  expect(html).not.toContain("Abrir búsqueda");
  expect(html).not.toContain("Eventos");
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
      /["'](Eventos|Capítulo|Próximos|Buscar|Saltar al contenido)["']/,
    );
  }
});
