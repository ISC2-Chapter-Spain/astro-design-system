// @vitest-environment jsdom
import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { expect, test } from "vitest";
import { SiteHeader } from "./SiteHeader";
import type { SiteHeaderMiniCart, SiteHeaderUtility } from "./types";

const utility: SiteHeaderUtility = {
  registerLink: { label: "Regístrate", href: "/registro" },
  searchLabel: "Abrir búsqueda",
  signInLink: { label: "Acceder", href: "/acceso" },
  currencyLabel: "Moneda",
  currency: "usd",
  currencyOptions: [{ value: "usd", label: "USD $" }],
  cartLabel: "Carrito",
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
  skipLabel: "Saltar al contenido",
  skipHref: "#contenido",
  navLabel: "Principal",
  items: [{ label: "Eventos", href: "/eventos" }],
  searchLabel: "Buscar",
  searchCloseLabel: "Cerrar búsqueda",
  searchSubmitLabel: "Enviar",
  searchGuidance,
  menuLabel: "Menú",
  menuTitle: "Navegación",
  utility,
};

const miniCart: SiteHeaderMiniCart = {
  title: "Mini carrito",
  closeLabel: "Cerrar",
  emptyLine: "Tu carrito está vacío.",
  emptyHeadline: "Empieza tu recorrido con las recomendaciones de ISC2",
  suggestedLabel: "Enlaces sugeridos",
  suggestedLinks: [
    { label: "Certified in Cybersecurity", href: "/certifications/cc" },
    {
      label: "CISSP – The Worlds Premier Cybersecurity Certification",
      href: "/certifications/cissp",
    },
  ],
};

const englishCart: SiteHeaderMiniCart = {
  ...miniCart,
  title: "Mini cart",
  closeLabel: "Close",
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

function cartButton(host: HTMLElement): HTMLButtonElement {
  const button = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-utility-cart"]',
  );
  if (!button) {
    throw new Error("The cart button did not render.");
  }
  return button;
}

function openCart(host: HTMLElement): HTMLElement {
  const button = cartButton(host);
  expect(button.getAttribute("aria-haspopup")).toBe("dialog");
  flushSync(() => {
    button.click();
  });
  const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
  if (!dialog) {
    throw new Error("The mini cart did not open.");
  }
  return dialog;
}

test("the cart button opens a panel named by its title and Escape returns focus to it", async () => {
  const { host, restore } = mountInteractive(
    <SiteHeader {...chapter} utility={utility} miniCart={miniCart} />,
  );
  const button = cartButton(host);
  const dialog = openCart(host);
  await tick();
  const titleId = dialog.getAttribute("aria-labelledby");
  expect(titleId).toBeTruthy();
  expect(document.getElementById(titleId ?? "")?.textContent).toBe(
    "Mini carrito",
  );
  const close = dialog.querySelector("button");
  expect(close?.textContent).toBe("Cerrar");
  press(document, "Escape");
  await tick();
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  expect(document.activeElement).toBe(button);
  restore();
});

test("the close control takes its English name from the prop and closes the panel", async () => {
  const { host, restore } = mountInteractive(
    <SiteHeader {...chapter} utility={utility} miniCart={englishCart} />,
  );
  const button = cartButton(host);
  const dialog = openCart(host);
  await tick();
  const titleId = dialog.getAttribute("aria-labelledby");
  expect(document.getElementById(titleId ?? "")?.textContent).toBe("Mini cart");
  const close = dialog.querySelector<HTMLButtonElement>("button");
  expect(close?.textContent).toBe("Close");
  flushSync(() => {
    close?.click();
  });
  await tick();
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  expect(document.activeElement).toBe(button);
  restore();
});

test("a pointer press outside the panel closes it", async () => {
  const { host, restore } = mountInteractive(
    <SiteHeader {...chapter} utility={utility} miniCart={miniCart} />,
  );
  openCart(host);
  await tick();
  flushSync(() => {
    document.body.dispatchEvent(
      new Event("pointerdown", { bubbles: true, cancelable: true }),
    );
  });
  await tick();
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  restore();
});

test("suggested links render as a list labelled by the group label", async () => {
  const { host, restore } = mountInteractive(
    <SiteHeader {...chapter} utility={utility} miniCart={miniCart} />,
  );
  const dialog = openCart(host);
  await tick();
  const group = dialog.querySelector<HTMLElement>(
    'section[data-slot="site-header-minicart-links"]',
  );
  const label = group?.querySelector<HTMLElement>(
    '[data-slot="site-header-minicart-links-label"]',
  );
  expect(label?.textContent).toBe("Enlaces sugeridos");
  expect(group?.getAttribute("aria-labelledby")).toBe(label?.id);
  const items = group?.querySelectorAll("ul > li > a") ?? [];
  expect(items).toHaveLength(2);
  expect(items[0]?.getAttribute("href")).toBe("/certifications/cc");
  expect(
    items[0]?.querySelector('[data-slot="site-header-minicart-link-label"]')
      ?.textContent,
  ).toBe("Certified in Cybersecurity");
  expect(
    items[0]?.querySelector('[data-slot="site-header-chevron-icon"]'),
  ).not.toBeNull();
  expect(
    items[0]?.querySelector('[data-slot="site-header-minicart-link-label"]')
      ?.className,
  ).toContain("line-clamp-2");
  restore();
});

test("an empty cart renders its two lines and no link group", async () => {
  const { host, restore } = mountInteractive(
    <SiteHeader
      {...chapter}
      utility={utility}
      miniCart={{ ...miniCart, suggestedLinks: [] }}
    />,
  );
  const dialog = openCart(host);
  await tick();
  expect(
    dialog.querySelector('[data-slot="site-header-minicart-empty-line"]')
      ?.textContent,
  ).toBe("Tu carrito está vacío.");
  expect(
    dialog.querySelector('[data-slot="site-header-minicart-empty-headline"]')
      ?.textContent,
  ).toBe("Empieza tu recorrido con las recomendaciones de ISC2");
  expect(
    dialog.querySelector('[data-slot="site-header-minicart-links"]'),
  ).toBeNull();
  expect(dialog.querySelector("ul")).toBeNull();
  restore();
});

test("omitting the suggested links hides the group the same way", async () => {
  const { suggestedLinks: _omitted, ...withoutLinks } = miniCart;
  const { host, restore } = mountInteractive(
    <SiteHeader {...chapter} utility={utility} miniCart={withoutLinks} />,
  );
  const dialog = openCart(host);
  await tick();
  expect(
    dialog.querySelector('[data-slot="site-header-minicart-links"]'),
  ).toBeNull();
  restore();
});

test("the panel is the wide right sheet with a still header and a scrolling body", async () => {
  const { host, restore } = mountInteractive(
    <SiteHeader {...chapter} utility={utility} miniCart={miniCart} />,
  );
  const dialog = openCart(host);
  await tick();
  const tokens = (dialog.className ?? "").split(" ");
  expect(tokens).toContain("right-0");
  expect(tokens).toContain("w-[calc(100dvw-2.5rem)]");
  expect(tokens).toContain("sm:max-w-[34rem]");
  expect(tokens).toContain("h-full");
  const column = dialog.querySelector('[data-slot="site-header-minicart"]');
  const columnTokens = (column?.className ?? "").split(" ");
  expect(columnTokens).toEqual(
    expect.arrayContaining(["flex", "h-full", "flex-col"]),
  );
  const group = dialog.querySelector(
    '[data-slot="site-header-minicart-links"]',
  );
  const groupTokens = (group?.className ?? "").split(" ");
  expect(groupTokens).toEqual(
    expect.arrayContaining(["flex-1", "min-h-0", "overflow-y-auto"]),
  );
  const header = dialog.querySelector(
    '[data-slot="site-header-minicart-header"]',
  );
  expect(header?.className.split(" ")).toContain("pr-10");
  expect(group?.contains(header ?? null)).toBe(false);
  restore();
});

test("without a miniCart the cart button is a plain button with no dialog", () => {
  const opened: string[] = [];
  const { host, restore } = mount(
    <SiteHeader
      {...chapter}
      utility={{ ...utility, onCartOpen: () => opened.push("cart") }}
    />,
  );
  const button = cartButton(host);
  expect(button.getAttribute("aria-haspopup")).toBeNull();
  flushSync(() => {
    button.click();
  });
  expect(opened).toEqual(["cart"]);
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  restore();
});
