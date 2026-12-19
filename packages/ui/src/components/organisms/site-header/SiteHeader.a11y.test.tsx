import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { SiteHeader } from "./SiteHeader";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  // The server renderer hoists an image preload ahead of the header.
  const element = document.body.querySelector(
    'header[data-slot="site-header"]',
  );
  if (!element) {
    throw new Error("Site header did not render.");
  }
  return element as HTMLElement;
}

const searchGuidance = {
  tipsLabel: "Prueba lo siguiente",
  tips: ["Revisa la ortografía."],
  recommendedLabel: "ISC2 recomienda",
  recommended: [{ label: "Certificaciones ISC2", href: "/certificaciones" }],
  quickLabel: "Acceso rápido",
  quickLinks: [{ label: "Mis cursos", href: "/cursos" }],
} as const;

const utility = {
  registerLink: { label: "Inscríbete al examen", href: "/examenes" },
  searchLabel: "Abrir búsqueda",
  signInLink: { label: "Acceder", href: "/acceso" },
  currencyLabel: "Moneda",
  currency: "usd",
  currencyOptions: [
    { value: "usd", label: "USD $" },
    { value: "eur", label: "EUR €" },
  ],
  cartLabel: "Carrito",
};

const chapter = {
  homeHref: "/",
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
            { label: "Próximos", href: "/eventos" },
            { label: "Archivo", href: "/eventos/archivo" },
          ],
        },
      ],
    },
  ],
  searchLabel: "Buscar",
  searchCloseLabel: "Cerrar búsqueda",
  searchSubmitLabel: "Buscar",
  searchPlaceholder: "Certificaciones",
  searchGuidance,
  menuLabel: "Menú",
  menuTitle: "Capítulo",
  utility,
};

function mountInteractive(node: React.ReactNode) {
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T) {
    if (child.parentNode !== this) {
      return child;
    }
    return removeChild.call(this, child) as T;
  };
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return {
    host,
    root,
    restore: () => {
      Node.prototype.removeChild = removeChild;
      root.unmount();
    },
  };
}

function triggerByName(host: HTMLElement, name: string): HTMLButtonElement {
  const trigger = [...host.querySelectorAll("button")].find(
    (button) => button.getAttribute("aria-label") === name,
  );
  if (!trigger) {
    throw new Error(`Site header did not render the ${name} trigger.`);
  }
  return trigger;
}

test("a named header can receive focus and has no axe violations", async () => {
  const header = mount(<SiteHeader {...chapter} />);
  expect(header.tagName).toBe("HEADER");
  expect(header.getAttribute("data-slot")).toBe("site-header");
  const skip = header.querySelector('a[href="#contenido"]');
  expect(skip?.textContent).toBe("Saltar al contenido");
  const nav = header.querySelector("nav");
  expect(nav?.getAttribute("aria-label")).toBe("Principal");
  expect(
    header.querySelector('[data-slot="site-header-search-trigger"]'),
  ).toBeTruthy();
  (skip as HTMLElement | null)?.focus();
  expect(document.activeElement).toBe(skip);
  await expectNoA11yViolations(header.outerHTML);
});

test("a logo link without a name is reported", async () => {
  mount(<SiteHeader {...chapter} logoAlt={undefined} wordmark={undefined} />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});

test("an icon control with no accessible name is reported", async () => {
  mount(<SiteHeader {...chapter} menuLabel="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("opening the menu moves focus into a named dialog and escape closes it", async () => {
  const { host, restore } = mountInteractive(<SiteHeader {...chapter} />);
  const trigger = triggerByName(host, "Menú");
  flushSync(() => {
    trigger.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  const dialog = document.querySelector("[role='dialog']");
  expect(dialog?.textContent).toContain("Capítulo");
  expect(dialog?.textContent).toContain("Inicio");
  expect(dialog?.className).toContain("top-0");
  expect(dialog?.className).toContain("h-dvh");
  const events = dialog?.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-mobile-trigger"]',
  );
  expect(events?.getAttribute("aria-expanded")).toBe("false");
  flushSync(() => {
    events?.click();
  });
  expect(dialog?.textContent).toContain("Próximos");
  expect(dialog?.textContent).toContain("Archivo");
  expect(dialog?.contains(document.activeElement)).toBe(true);
  expect(dialog?.querySelector("[data-slot='search-field']")).toBeNull();
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='dialog']")).toBeNull();
  flushSync(() => {
    trigger.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  const reopened = document.querySelector("[role='dialog']");
  const outside = document.createElement("button");
  outside.textContent = "Outside";
  document.body.append(outside);
  outside.focus();
  expect(reopened?.contains(document.activeElement)).toBe(true);
  const reopenedEvents = reopened?.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-mobile-trigger"]',
  );
  flushSync(() => {
    reopenedEvents?.click();
  });
  expect(reopened?.textContent).toContain("Próximos");
  await expectNoA11yViolations(reopened?.outerHTML ?? "");
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='dialog']")).toBeNull();
  restore();
});

test("the magnifier opens the search panel with a named field and no violations", async () => {
  const { host, restore } = mountInteractive(<SiteHeader {...chapter} />);
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-search-trigger"]',
  );
  if (!trigger) {
    throw new Error("Search trigger did not render.");
  }
  expect(trigger.getAttribute("aria-label")).toBe("Buscar");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  flushSync(() => {
    trigger.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  const panel = host.querySelector<HTMLElement>(
    '[data-slot="site-header-search"]',
  );
  if (!panel) {
    throw new Error("Search panel did not open.");
  }
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(document.querySelector("[role='dialog']")).toBeNull();
  const form = panel.querySelector<HTMLFormElement>('form[role="search"]');
  expect(form?.getAttribute("aria-label")).toBe("Buscar");
  expect(
    form?.querySelector('input[type="text"]')?.getAttribute("aria-label"),
  ).toBe("Buscar");
  expect(
    form?.querySelector('button[type="submit"]')?.getAttribute("aria-label"),
  ).toBe("Buscar");
  expect(panel.textContent).toContain("Cerrar búsqueda");
  expect(
    panel.querySelector('[data-slot="site-header-search-close"]')?.textContent,
  ).toBe("Cerrar búsqueda");
  expect(panel.textContent).not.toContain("Abrir búsqueda");
  expect(host.querySelectorAll("header")).toHaveLength(1);
  await expectNoA11yViolations(host.outerHTML);
  restore();
});

test("the utility strip sits inside the header landmark without axe violations", async () => {
  const header = mount(<SiteHeader {...chapter} utility={utility} />);
  const strip = header.querySelector('[data-slot="site-header-utility"]');
  expect(strip).not.toBeNull();
  const names = [...(strip?.querySelectorAll("[aria-label]") ?? [])].map(
    (control) => control.getAttribute("aria-label"),
  );
  expect(names).toEqual(["Abrir búsqueda", "Acceder", "Moneda", "Carrito"]);
  expect(strip?.querySelector('[role="combobox"]')?.textContent).toBe("USD $");
  await expectNoA11yViolations(header.outerHTML);
});

test("a disabled cart button stays accessible and reports its busy state", async () => {
  const header = mount(
    <SiteHeader {...chapter} utility={{ ...utility, cartDisabled: true }} />,
  );
  const cart = header.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-utility-cart"]',
  );
  expect(cart?.disabled).toBe(true);
  expect(cart?.getAttribute("aria-busy")).toBe("true");
  expect(cart?.getAttribute("aria-label")).toBe("Carrito");
  await expectNoA11yViolations(header.outerHTML);
});

const miniCart = {
  title: "Mini carrito",
  closeLabel: "Cerrar",
  emptyLine: "Tu carrito está vacío.",
  emptyHeadline: "Empieza tu recorrido con las recomendaciones de ISC2",
  suggestedLabel: "Enlaces sugeridos",
  suggestedLinks: [
    { label: "Certified in Cybersecurity - CC", href: "/certifications/cc" },
    { label: "Get Help", href: "/contact-us" },
  ],
};

test("the open mini cart is a named dialog with no axe violations", async () => {
  const { host, restore } = mountInteractive(
    <SiteHeader {...chapter} utility={utility} miniCart={miniCart} />,
  );
  const trigger = triggerByName(host, "Carrito");
  flushSync(() => {
    trigger.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  const dialog = document.querySelector<HTMLElement>("[role='dialog']");
  expect(dialog).not.toBeNull();
  const titleId = dialog?.getAttribute("aria-labelledby");
  expect(document.getElementById(titleId ?? "")?.textContent).toBe(
    "Mini carrito",
  );
  expect(dialog?.querySelector("button")?.textContent).toBe("Cerrar");
  expect(dialog?.querySelectorAll("ul > li > a")).toHaveLength(2);
  expect(dialog?.textContent).toContain("Tu carrito está vacío.");
  await expectNoA11yViolations(dialog?.outerHTML ?? "");
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='dialog']")).toBeNull();
  restore();
});

test("the open mega panel is a named region and the header has no axe violations", async () => {
  const megaItems = [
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
  ];
  const { host, restore } = mountInteractive(
    <SiteHeader {...chapter} items={megaItems} />,
  );
  const trigger = [
    ...host.querySelectorAll<HTMLButtonElement>(
      '[data-slot="nav-dropdown-trigger"]',
    ),
  ][0];
  expect(trigger?.textContent).toContain("Sobre ISC2");
  flushSync(() => {
    trigger?.click();
  });
  const panel = document.querySelector<HTMLElement>("[data-variant='mega']");
  expect(panel?.tagName).toBe("SECTION");
  expect(panel?.getAttribute("aria-labelledby")).toBe(trigger?.id);
  expect(panel?.getAttribute("id")).toBe(
    trigger?.getAttribute("aria-controls"),
  );
  expect(panel?.querySelectorAll("a")).toHaveLength(3);
  expect(
    document.querySelectorAll("[data-slot='site-header-menu-heading']"),
  ).toHaveLength(2);
  await expectNoA11yViolations(document.body.innerHTML);
  restore();
});
