// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { expect, test } from "vitest";
import { SiteHeader } from "./SiteHeader";
import type { SiteHeaderItem } from "./types";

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
  logoSrc: "/brand/chapter-lockup.svg",
  logoAlt: "ISC2 Chapter Spain",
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
            { label: "Próximos", href: "/eventos/proximos" },
            { label: "Archivo", href: "/eventos/archivo" },
          ],
        },
      ],
    },
    { label: "Contacto", href: "/contacto" },
  ] as readonly SiteHeaderItem[],
  searchLabel: "Buscar",
  searchCloseLabel: "Cerrar búsqueda",
  searchSubmitLabel: "Enviar",
  searchGuidance,
  menuLabel: "Menú",
  menuTitle: "Navegación",
  utility: {
    registerLink: { label: "Inscríbete al examen", href: "/examenes" },
    searchLabel: "Abrir búsqueda",
    signInLink: { label: "Acceder", href: "/acceso" },
    currencyLabel: "Moneda",
    currency: "usd",
    currencyOptions: [{ value: "usd", label: "USD $" }],
    cartLabel: "Carrito",
  },
};

function mount(node: ReactNode) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return {
    host,
    restore: () => {
      root.unmount();
      host.remove();
    },
  };
}

function mountInteractive(node: ReactNode) {
  const original = Node.prototype.removeChild;
  Node.prototype.removeChild = function removeChild(this: Node, child: Node) {
    try {
      return original.call(this, child);
    } catch {
      return child;
    }
  };
  const mounted = mount(node);
  return {
    host: mounted.host,
    restore: () => {
      mounted.restore();
      Node.prototype.removeChild = original;
    },
  };
}

function press(target: EventTarget, key: string) {
  flushSync(() => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
    );
  });
}

const tick = () => new Promise((resolve) => setTimeout(resolve, 20));

function menuTrigger(host: HTMLElement, name = "Menú"): HTMLButtonElement {
  const button = host.querySelector<HTMLButtonElement>(
    `button[aria-label="${name}"]`,
  );
  if (!button) {
    throw new Error("The menu trigger did not render.");
  }
  return button;
}

function openMenu(host: HTMLElement, name = "Menú"): HTMLElement {
  const button = menuTrigger(host, name);
  flushSync(() => {
    button.click();
  });
  const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
  if (!dialog) {
    throw new Error("The mobile panel did not open.");
  }
  return dialog;
}

function tokens(element: Element | null): string[] {
  return (element?.getAttribute("class") ?? "").split(" ").filter(Boolean);
}

test("the toggle swaps to the close mark and escape restores focus and the hamburger", async () => {
  const { host, restore } = mountInteractive(<SiteHeader {...chapter} />);
  const trigger = menuTrigger(host);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(
    trigger.querySelector('[data-slot="site-header-menu-icon"]'),
  ).not.toBeNull();
  expect(
    trigger.querySelector('[data-slot="site-header-close-icon"]'),
  ).toBeNull();
  expect(tokens(trigger)).toContain("md:hidden");

  openMenu(host);
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  const glyph = trigger.querySelector('[data-slot="site-header-close-icon"]');
  expect(glyph).not.toBeNull();
  expect(glyph?.getAttribute("aria-hidden")).toBe("true");
  expect(tokens(glyph)).toContain("size-6");
  expect(
    trigger.querySelector('[data-slot="site-header-menu-icon"]'),
  ).toBeNull();

  await tick();
  press(document, "Escape");
  await tick();
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(
    trigger.querySelector('[data-slot="site-header-menu-icon"]'),
  ).not.toBeNull();
  expect(document.activeElement).toBe(trigger);
  restore();
});

test("the panel is flush below sm and returns to the card geometry from sm up", async () => {
  const { host, restore } = mountInteractive(<SiteHeader {...chapter} />);
  const dialog = openMenu(host);
  await tick();
  const panel = tokens(dialog);
  expect(panel).toEqual(
    expect.arrayContaining([
      "flex",
      "flex-col",
      "top-0",
      "h-dvh",
      "overflow-y-auto",
      "rounded-none",
      "border-transparent",
      "shadow-none",
      "pb-8",
      "sm:top-6",
      "sm:left-4",
      "sm:right-4",
      "sm:h-auto",
      "sm:max-h-[calc(100vh-3rem)]",
      "sm:rounded-lg",
      "sm:pb-0",
      "sm:shadow-md",
    ]),
  );
  for (const dropped of [
    "left-0",
    "right-0",
    "left-8",
    "right-8",
    "w-3/4",
    "p-6",
    "gap-4",
    "w-full",
  ]) {
    expect(panel, dropped).not.toContain(dropped);
  }
  const titleId = dialog.getAttribute("aria-labelledby");
  const title = document.getElementById(titleId ?? "");
  expect(title?.textContent).toBe("Navegación");
  expect(tokens(title)).toContain("sr-only");
  restore();
});

test("the panel header carries the brand row and its single close control", async () => {
  const { host, restore } = mountInteractive(<SiteHeader {...chapter} />);
  const dialog = openMenu(host);
  await tick();
  const brand = dialog.querySelector('[data-slot="site-header-logo"]');
  const header = brand?.parentElement ?? null;
  expect(tokens(header)).toEqual(
    expect.arrayContaining([
      "flex",
      "items-center",
      "justify-between",
      "px-4",
      "py-5",
      "lg:p-8",
      "max-sm:px-8",
      "max-sm:pt-16",
    ]),
  );
  const list = dialog.querySelector("nav");
  expect(tokens(list)).toEqual(
    expect.arrayContaining(["flex", "flex-col", "px-8", "sm:px-6"]),
  );
  const close = header?.querySelectorAll("button") ?? [];
  expect(close).toHaveLength(1);
  expect(close[0]?.getAttribute("aria-label")).toBe("Menú");
  expect(close[0]?.getAttribute("aria-expanded")).toBe("true");
  expect(
    close[0]?.querySelector('[data-slot="site-header-close-icon"]'),
  ).not.toBeNull();

  flushSync(() => {
    close[0]?.click();
  });
  await tick();
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  expect(document.activeElement).toBe(menuTrigger(host));
  restore();
});

test("the panel takes the close name and title from the props", async () => {
  const { host, restore } = mountInteractive(
    <SiteHeader {...chapter} menuLabel="Menu" menuTitle="Chapter" />,
  );
  const dialog = openMenu(host, "Menu");
  await tick();
  const titleId = dialog.getAttribute("aria-labelledby");
  expect(document.getElementById(titleId ?? "")?.textContent).toBe("Chapter");
  expect(dialog.querySelector('button[aria-label="Menu"]')).not.toBeNull();
  expect(dialog.querySelector('button[aria-label="Menú"]')).toBeNull();
  restore();
});

test("the item list renders once with unique ids across the header", async () => {
  const { host, restore } = mountInteractive(<SiteHeader {...chapter} />);
  const dialog = openMenu(host);
  await tick();
  expect(dialog.querySelectorAll("nav")).toHaveLength(1);
  const labels = [...(dialog.querySelector("nav")?.children ?? [])].map(
    (row) => row.textContent,
  );
  expect(labels).toEqual(["Inicio", "Eventos", "Contacto"]);
  const text = dialog.textContent ?? "";
  expect(text.split("Inicio")).toHaveLength(2);
  expect(text.split("Eventos")).toHaveLength(2);

  const ids = [...document.querySelectorAll("[id]")].map(
    (element) => element.id,
  );
  expect(new Set(ids).size).toBe(ids.length);
  restore();
});

test("each row carries the divider and the desktop trigger styling", async () => {
  const { host, restore } = mountInteractive(<SiteHeader {...chapter} />);
  const dialog = openMenu(host);
  await tick();
  const rows = [...(dialog.querySelector("nav")?.children ?? [])];
  for (const row of rows) {
    expect(tokens(row)).toEqual(
      expect.arrayContaining([
        "flex",
        "w-full",
        "items-center",
        "justify-between",
        "border-b",
        "border-border",
        "sm:border-none",
      ]),
    );
    const control = row.firstElementChild;
    expect(tokens(control)).toEqual(
      expect.arrayContaining([
        "flex",
        "w-full",
        "items-center",
        "justify-between",
        "rounded-sm",
        "hover:bg-accent",
        "focus-visible:ring-ring",
      ]),
    );
  }
  const trigger = dialog.querySelector(
    '[data-slot="site-header-mobile-trigger"]',
  );
  expect(tokens(trigger)).toContain("text-left");
  const link = dialog.querySelector('[data-slot="site-header-link"]');
  expect(link?.getAttribute("href")).toBe("/");
  expect(tokens(link)).toContain("flex!");
  expect(tokens(link)).toContain("text-inherit!");
  expect(tokens(link)).toContain("underline-offset-4");
  expect(tokens(link)).not.toContain("underline");
  restore();
});

test("a row with children reveals them inline and announces its state", async () => {
  const { host, restore } = mountInteractive(<SiteHeader {...chapter} />);
  const dialog = openMenu(host);
  await tick();
  const trigger = dialog.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-mobile-trigger"]',
  );
  if (!trigger) {
    throw new Error("The disclosure trigger did not render.");
  }
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(trigger.getAttribute("aria-controls")).toBeNull();
  expect(dialog.querySelector("ul")).toBeNull();
  const closedChevron = trigger.querySelector(
    '[data-slot="site-header-chevron-icon"]',
  );
  expect(closedChevron?.getAttribute("aria-hidden")).toBe("true");
  expect(tokens(closedChevron)).toContain("rotate-90");
  expect(tokens(closedChevron)).not.toContain("rotate-270");

  flushSync(() => {
    trigger.click();
  });
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  const listId = trigger.getAttribute("aria-controls") ?? "";
  const list = document.getElementById(listId);
  expect(list?.tagName).toBe("UL");
  const children = [...(list?.querySelectorAll("a") ?? [])];
  expect(children.map((child) => child.textContent)).toEqual([
    "Próximos",
    "Archivo",
  ]);
  expect(children.map((child) => child.getAttribute("href"))).toEqual([
    "/eventos/proximos",
    "/eventos/archivo",
  ]);
  expect(
    tokens(trigger.querySelector('[data-slot="site-header-chevron-icon"]')),
  ).toContain("rotate-270");

  flushSync(() => {
    trigger.click();
  });
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(trigger.getAttribute("aria-controls")).toBeNull();
  expect(dialog.querySelector("ul")).toBeNull();
  restore();
});

test("a grouped item lists its column links inline with the external attributes", async () => {
  const { host, restore } = mountInteractive(
    <SiteHeader
      {...chapter}
      items={[
        { label: "Inicio", href: "/" },
        {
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
        },
      ]}
    />,
  );
  const dialog = openMenu(host);
  await tick();
  const trigger = [
    ...dialog.querySelectorAll<HTMLButtonElement>(
      '[data-slot="site-header-mobile-trigger"]',
    ),
  ].find((button) => button.textContent?.includes("Sobre ISC2"));
  if (!trigger) {
    throw new Error("The grouped disclosure trigger did not render.");
  }
  flushSync(() => {
    trigger.click();
  });
  const list = document.getElementById(
    trigger.getAttribute("aria-controls") ?? "",
  );
  const children = [...(list?.querySelectorAll("a") ?? [])];
  expect(children.map((child) => child.textContent)).toEqual([
    "Quiénes somos",
    "Contacto",
    "Becas",
  ]);
  expect(children[2]?.getAttribute("target")).toBe("_blank");
  expect(children[2]?.getAttribute("rel")).toBe("noopener noreferrer");
  expect(children[0]?.getAttribute("target")).toBeNull();
  restore();
});

test("the panel disclosure renders through the Button atom", () => {
  const { host, restore } = mountInteractive(
    <SiteHeader
      {...chapter}
      items={[
        { label: "Inicio", href: "/" },
        {
          label: "Sobre ISC2",
          title: "Sobre ISC2",
          columns: [{ items: [{ label: "Quiénes somos", href: "/sobre" }] }],
        },
      ]}
    />,
  );
  const dialog = openMenu(host);
  const trigger = dialog.querySelector(
    '[data-slot="site-header-mobile-trigger"]',
  );
  expect(tokens(trigger)).toEqual(
    expect.arrayContaining([
      "flex!",
      "h-auto!",
      "justify-between!",
      "px-3!",
      "hover:rounded-sm!",
      "font-medium",
      "whitespace-nowrap",
    ]),
  );
  restore();
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(
    path.join(directory, "SiteHeaderMobilePanel.tsx"),
    "utf8",
  );
  expect(source).not.toMatch(/<button[\s>]/);
  expect(source).toContain('from "../../atoms/button"');
});
