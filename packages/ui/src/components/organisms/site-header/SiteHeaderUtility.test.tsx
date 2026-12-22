// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import path from "node:path";
import { useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeader } from "./SiteHeader";
import type { SiteHeaderCurrencyOption, SiteHeaderUtility } from "./types";

const searchGuidance = {
  tipsLabel: "Prueba lo siguiente",
  tips: ["Revisa la ortografía."],
  recommendedLabel: "ISC2 recomienda",
  recommended: [{ label: "Certificaciones ISC2", href: "/certificaciones" }],
  quickLabel: "Acceso rápido",
  quickLinks: [{ label: "Mis cursos", href: "/cursos" }],
} as const;

const currencies: readonly SiteHeaderCurrencyOption[] = [
  { value: "usd", label: "USD $" },
  { value: "eur", label: "EUR €" },
];

const utility: SiteHeaderUtility = {
  registerLink: { label: "Inscríbete al examen", href: "/examenes" },
  searchLabel: "Abrir búsqueda",
  signInLink: { label: "Acceder", href: "/acceso" },
  currencyLabel: "Moneda",
  currency: "usd",
  currencyOptions: currencies,
  cartLabel: "Carrito",
};

const chapter = {
  homeHref: "/",
  logoSrc: "/brand/chapter-lockup.svg",
  logoAlt: "ISC2 Chapter Spain",
  skipLabel: "Saltar al contenido",
  skipHref: "#contenido",
  navLabel: "Principal",
  items: [{ label: "Inicio", href: "/" }],
  searchLabel: "Buscar",
  searchCloseLabel: "Cerrar búsqueda",
  searchSubmitLabel: "Buscar",
  searchPlaceholder: "Certificaciones",
  searchGuidance,
  menuLabel: "Menú",
  menuTitle: "Capítulo",
  utility,
} as const;

function attribute(html: string, slot: string): string {
  const match = html.match(new RegExp(`<[^>]*data-slot="${slot}"[^>]*>`));
  if (!match) {
    throw new Error(`Missing data-slot ${slot}.`);
  }
  return match[0];
}

test("always renders the strip and hands search to it from md up", () => {
  const html = renderToStaticMarkup(<SiteHeader {...chapter} />);
  for (const slot of [
    "site-header-utility",
    "site-header-utility-register",
    "site-header-utility-search",
    "site-header-utility-sign-in",
    "site-header-utility-currency",
    "site-header-utility-cart",
  ]) {
    expect(html, slot).toContain(slot);
  }
  const cardTrigger = attribute(html, "site-header-search-trigger");
  expect(cardTrigger).toContain('aria-label="Buscar"');
  expect(cardTrigger).toContain("md:hidden");
  expect(html).not.toContain("site-search-form");
});

test("renders the five strip controls before the card in reference order", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} utility={utility} />,
  );
  const slots = [
    "site-header-utility-register",
    "site-header-utility-search",
    "site-header-utility-sign-in",
    "site-header-utility-currency",
    "site-header-utility-cart",
  ];
  const positions = slots.map((slot) => {
    const index = html.indexOf(`data-slot="${slot}"`);
    expect(index, slot).toBeGreaterThan(-1);
    return index;
  });
  expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  expect(html.indexOf('data-slot="site-header-utility"')).toBeLessThan(
    html.indexOf('data-slot="site-header-logo"'),
  );
  const register = attribute(html, "site-header-utility-register");
  expect(register).toContain('href="/examenes"');
  expect(html).toContain(">Inscríbete al examen</a>");
  const search = attribute(html, "site-header-utility-search");
  expect(search).toContain('aria-label="Abrir búsqueda"');
  expect(search).toContain('type="button"');
  const signIn = attribute(html, "site-header-utility-sign-in");
  expect(signIn).toContain('href="/acceso"');
  expect(signIn).toContain('aria-label="Acceder"');
  const cart = attribute(html, "site-header-utility-cart");
  expect(cart).toContain('aria-label="Carrito"');
  const currency = attribute(html, "select-trigger");
  expect(currency).toContain('role="combobox"');
  expect(currency).toContain('aria-label="Moneda"');
  expect(currency).toContain('aria-expanded="false"');
  expect(html).toContain(">USD $</span>");
});

test("hangs the strip above the card without touching the card offsets", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} sticky utility={utility} />,
  );
  const strip = attribute(html, "site-header-utility");
  for (const entry of [
    "absolute",
    "-top-6",
    "h-6",
    "-left-4",
    "-right-4",
    "z-10",
    "sm:left-auto",
    "sm:right-4",
  ]) {
    expect(strip, entry).toContain(entry);
  }
  expect(strip).not.toContain("md:right-8");
  expect(strip).not.toContain("sm:right-8");
  const bar = attribute(html, "site-header-utility-bar");
  for (const entry of [
    "rounded-b-lg",
    "bg-foreground",
    "text-background",
    "sm:w-auto",
  ]) {
    expect(bar, entry).toContain(entry);
  }
  const controls = attribute(html, "site-header-utility-controls");
  for (const entry of [
    "justify-around",
    "max-sm:mx-auto",
    "max-sm:max-w-[25rem]",
    "sm:justify-normal",
  ]) {
    expect(controls, entry).toContain(entry);
  }
  const card = attribute(html, "site-header");
  expect(card).toContain("top-[calc(env(safe-area-inset-top)+1.5rem)]");
  expect(card).toContain("my-6");
  expect(card).toContain("z-30");
});

function classTokens(tag: string): string[] {
  const match = tag.match(/class="([^"]*)"/);
  return match ? match[1].split(" ") : [];
}

test("keeps the strip magnifier as the only search control from md up", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} utility={utility} />,
  );
  const search = classTokens(attribute(html, "site-header-utility-search"));
  expect(search).toContain("hidden!");
  expect(search).toContain("md:inline-flex!");
  // The Button atom carries `inline-flex`, which ties with `hidden` and wins
  // in the sheet, showing the magnifier below md where the card trigger is the
  // search control. The important marker decides the tie at every width.
  expect(search).toContain("inline-flex");
  const cardTrigger = classTokens(
    attribute(html, "site-header-search-trigger"),
  );
  expect(cardTrigger).toContain("md:hidden");
  expect(cardTrigger).toContain("size-9");
  expect(html).not.toContain("site-search-form");
});

test("marks the cart button busy while it is disabled", () => {
  const busy = renderToStaticMarkup(
    <SiteHeader {...chapter} utility={{ ...utility, cartDisabled: true }} />,
  );
  const cart = attribute(busy, "site-header-utility-cart");
  expect(cart).toContain("disabled");
  expect(cart).toContain('aria-busy="true"');
  expect(cart).toContain("disabled:cursor-progress");
  expect(cart).toContain("disabled:opacity-35");
  expect(cart).toContain("disabled:opacity-35!");
  expect(cart).toContain("disabled:pointer-events-auto!");
  const idle = renderToStaticMarkup(
    <SiteHeader {...chapter} utility={utility} />,
  );
  const idleCart = attribute(idle, "site-header-utility-cart");
  expect(idleCart).not.toContain("aria-busy");
  expect(idleCart).not.toContain(" disabled=");
});

test("carries the English strip the caller supplies", () => {
  const html = renderToStaticMarkup(
    <SiteHeader
      homeHref="/"
      logoSrc="/brand/chapter-lockup.svg"
      logoAlt="ISC2 Chapter Spain"
      skipLabel="Skip to content"
      skipHref="#content"
      navLabel="Main"
      items={[{ label: "Home", href: "/" }]}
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
        currency: "eur",
        currencyOptions: currencies,
        cartLabel: "Cart",
      }}
    />,
  );
  expect(html).toContain(">Register for exam</a>");
  expect(html).toContain('aria-label="Open search"');
  expect(html).toContain('aria-label="Sign in"');
  expect(html).toContain('aria-label="Currency"');
  expect(html).toContain(">EUR €</span>");
  expect(html).toContain('aria-label="Cart"');
  expect(html).not.toContain("Inscríbete");
  expect(html).not.toContain("Moneda");
  expect(html).not.toContain("Carrito");
});

function mount(node: React.ReactNode) {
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

function stubPointer(): () => void {
  const element = HTMLElement.prototype;
  const original = {
    hasPointerCapture: element.hasPointerCapture,
    setPointerCapture: element.setPointerCapture,
    releasePointerCapture: element.releasePointerCapture,
    scrollIntoView: element.scrollIntoView,
  };
  element.hasPointerCapture = () => false;
  element.setPointerCapture = () => {};
  element.releasePointerCapture = () => {};
  element.scrollIntoView = () => {};
  return () => {
    element.hasPointerCapture = original.hasPointerCapture;
    element.setPointerCapture = original.setPointerCapture;
    element.releasePointerCapture = original.releasePointerCapture;
    element.scrollIntoView = original.scrollIntoView;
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

test("the currency combobox opens a named listbox and reports the picked value", async () => {
  const restorePointer = stubPointer();
  const changes: string[] = [];
  function Harness() {
    const [currency, setCurrency] = useState("usd");
    return (
      <SiteHeader
        {...chapter}
        utility={{
          ...utility,
          currency,
          onCurrencyChange: (next) => {
            changes.push(next);
            setCurrency(next);
          },
        }}
      />
    );
  }
  const { host, restore } = mount(<Harness />);
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-utility-currency"] [role="combobox"]',
  );
  if (!trigger) {
    throw new Error("Currency combobox did not render.");
  }
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(trigger.textContent).toBe("USD $");
  press(trigger, "ArrowDown");
  await tick();
  const list = document.querySelector("[role='listbox']");
  expect(list).toBeTruthy();
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(list?.textContent).toContain("USD $");
  expect(list?.textContent).toContain("EUR €");
  const options = [...(list?.querySelectorAll("[role='option']") ?? [])];
  expect(options.length).toBe(2);
  const content = document.querySelector<HTMLElement>("[role='listbox']");
  if (!content) {
    throw new Error("Currency listbox did not open.");
  }
  const focused = document.activeElement ?? content;
  expect(focused.getAttribute("role")).toBe("option");
  press(focused, "ArrowDown");
  await tick();
  press(document.activeElement ?? content, "Enter");
  expect(changes).toEqual(["eur"]);
  expect(trigger.textContent).toBe("EUR €");
  expect(document.querySelector("[role='listbox']")).toBeNull();
  press(trigger, "ArrowDown");
  expect(document.querySelector("[role='listbox']")).toBeTruthy();
  press(document, "Escape");
  expect(document.querySelector("[role='listbox']")).toBeNull();
  restore();
  restorePointer();
});

test("the strip magnifier and the cart button fire their callbacks", () => {
  const calls: string[] = [];
  const { host, restore } = mount(
    <SiteHeader
      {...chapter}
      utility={{
        ...utility,
        onSearchOpen: () => calls.push("search"),
        onCartOpen: () => calls.push("cart"),
      }}
    />,
  );
  const search = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-utility-search"]',
  );
  const cart = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-utility-cart"]',
  );
  if (!search || !cart) {
    throw new Error("Strip controls did not render.");
  }
  flushSync(() => {
    search.click();
    cart.click();
  });
  expect(calls).toEqual(["search", "cart"]);
  const disabled = mount(
    <SiteHeader {...chapter} utility={{ ...utility, cartDisabled: true }} />,
  );
  const busyCart = disabled.host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-utility-cart"]',
  );
  expect(busyCart?.disabled).toBe(true);
  expect(busyCart?.getAttribute("aria-busy")).toBe("true");
  disabled.restore();
  restore();
});

test("the strip register and sign-in links render through the Link atom", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} utility={utility} />,
  );
  for (const slot of [
    "site-header-utility-register",
    "site-header-utility-sign-in",
  ]) {
    const tag = attribute(html, slot);
    expect(tag, slot).toMatch(/^<a\s/);
    const tokens = classTokens(tag);
    expect(tokens, slot).toContain("underline-offset-4");
    expect(tokens, slot).toContain("text-inherit!");
    expect(tokens, slot).toContain("focus-visible:ring-background!");
    expect(tokens, slot).not.toContain("underline");
  }
  const source = readFileSync(
    path.join(
      path.dirname(new URL(import.meta.url).pathname),
      "SiteHeaderUtility.tsx",
    ),
    "utf8",
  );
  expect(source).not.toMatch(/<a[\s>]/);
  expect(source).toContain('from "../../atoms/link"');
});

test("the strip cart and magnifier render through the Button atom", () => {
  const html = renderToStaticMarkup(
    <SiteHeader {...chapter} utility={utility} />,
  );
  for (const slot of [
    "site-header-utility-cart",
    "site-header-utility-search",
  ]) {
    const tokens = classTokens(attribute(html, slot));
    expect(tokens, slot).toContain("font-medium");
    expect(tokens, slot).toContain("whitespace-nowrap");
    expect(tokens, slot).toContain("px-2!");
    expect(tokens, slot).toContain("hover:rounded-sm!");
    expect(tokens, slot).toContain("focus-visible:ring-background!");
  }
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(
    path.join(directory, "SiteHeaderUtility.tsx"),
    "utf8",
  );
  expect(source).not.toMatch(/<button[\s>]/);
  expect(source).toContain('from "../../atoms/button"');
});
