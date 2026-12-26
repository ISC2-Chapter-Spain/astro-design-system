// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { Button } from "../../atoms/button";
import { SiteHeaderUtilityBar } from "./SiteHeaderUtilityBar";
import type {
  SiteHeaderCurrency,
  SiteHeaderUtilityBarCartProps,
  SiteHeaderUtilityBarProps,
} from "./types";

const searchTrigger = (
  <Button variant="ghost" size="icon" aria-label="Open search">
    S
  </Button>
);

const cartProps: SiteHeaderUtilityBarCartProps = {
  count: 2,
  items: [
    {
      id: "cc",
      href: "/courses/cc",
      name: "CC training kit",
      price: "$ 249.00",
      image: { src: "https://placehold.org/160x160", alt: "CC training kit" },
    },
  ],
  subtotal: "$ 249.00",
  taxes: "$ 0.00",
  total: "$ 249.00",
  onRemoveItem: () => {},
  checkout: { href: "/cart" },
};

const currency: SiteHeaderCurrency = {
  label: "Currency",
  value: "usd",
  options: [
    { value: "usd", label: "USD $" },
    { value: "eur", label: "EUR €" },
  ],
};

const baseProps: SiteHeaderUtilityBarProps = {
  utilityCta: <Button>Register for exam</Button>,
  search: searchTrigger,
  currency,
  cart: cartProps,
};

function render(props: SiteHeaderUtilityBarProps): HTMLElement {
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(<SiteHeaderUtilityBar {...props} />);
  return host;
}

function slot(host: ParentNode, name: string): HTMLElement {
  const node = host.querySelector<HTMLElement>(`[data-slot="${name}"]`);
  if (!node) {
    throw new Error(`The bar did not render ${name}.`);
  }
  return node;
}

test("renders the absolute bar at the top edge of the header with the reference offsets", () => {
  const host = render(baseProps);
  const bar = slot(host, "site-header-utility-bar");
  expect(bar.tagName).toBe("DIV");
  const className = bar.getAttribute("class") ?? "";
  for (const entry of [
    "absolute",
    "top-0",
    "z-10",
    "flex",
    "max-sm:left-4",
    "max-sm:right-4",
    "sm:right-12",
    "md:right-16",
  ]) {
    expect(className, entry).toContain(entry);
  }
  expect(className).not.toContain("relative");
  expect(className).not.toContain("w-full");
});

test("paints the dark tab with bottom rounding only and no border", () => {
  const host = render(baseProps);
  const surface = slot(host, "site-header-utility-bar-surface");
  const className = surface.getAttribute("class") ?? "";
  for (const entry of [
    "rounded-b-lg",
    "bg-foreground",
    "text-white-00",
    "max-sm:w-full",
  ]) {
    expect(className, entry).toContain(entry);
  }
  expect(className).not.toContain("rounded-t");
  expect(className).not.toContain("border");
  expect(className).not.toContain("bg-muted");
  expect(className).not.toContain("text-foreground");
});

test("the row packs around below sm inside the 400px cap and from the start at sm", () => {
  const host = render(baseProps);
  const row = slot(host, "site-header-utility-bar-row");
  const className = row.getAttribute("class") ?? "";
  for (const entry of [
    "flex",
    "h-full",
    "items-center",
    "justify-around",
    "max-sm:max-w-400",
    "max-sm:mx-auto",
    "sm:justify-normal",
  ]) {
    expect(className, entry).toContain(entry);
  }
});

test("renders the CTA, the search trigger and the cart group in that order", () => {
  const host = render(baseProps);
  const row = slot(host, "site-header-utility-bar-row");
  const items = [...row.children].map((child) =>
    child.getAttribute("data-slot"),
  );
  expect(items).toEqual([
    "site-header-utility-bar-cta",
    "site-header-utility-bar-search",
    "site-header-utility-bar-cart",
  ]);
  const [cta, search, cart] = [...row.children] as HTMLElement[];
  expect(cta.textContent).toBe("Register for exam");
  expect(search.textContent).toBe("S");
  expect(
    [...cart.children].map((child) => child.getAttribute("data-slot")),
  ).toEqual(["site-header-utility-currency", "site-header-utility-cart"]);
  for (const item of [cta, search, cart]) {
    expect(item.getAttribute("class")).toContain("first:rounded-bl-lg");
  }
  expect(search.getAttribute("class")).toContain("hidden");
  expect(search.getAttribute("class")).toContain("sm:block");
});

test("showCart false drops the cart group and keeps the CTA and the search trigger", () => {
  const host = render({ ...baseProps, showCart: false });
  expect(host.querySelector('[data-slot="site-header-utility-bar-cart"]')).toBe(
    null,
  );
  expect(host.querySelector('[data-slot="site-header-utility-currency"]')).toBe(
    null,
  );
  expect(host.querySelector('[data-slot="site-header-mini-cart"]')).toBe(null);
  expect(slot(host, "site-header-utility-bar-cta").textContent).toBe(
    "Register for exam",
  );
  expect(slot(host, "site-header-utility-bar-search").textContent).toBe("S");
  expect(
    [...slot(host, "site-header-utility-bar-row").children].map((child) =>
      child.getAttribute("data-slot"),
    ),
  ).toEqual(["site-header-utility-bar-cta", "site-header-utility-bar-search"]);
});

test("showCart defaults to true", () => {
  const html = renderToStaticMarkup(
    <SiteHeaderUtilityBar search={searchTrigger} cart={cartProps} />,
  );
  expect(html).toContain('data-slot="site-header-utility-bar-cart"');
  expect(html).toContain('data-slot="site-header-mini-cart"');
});

test("omits the CTA slot when the caller passes no utilityCta", () => {
  const host = render({ search: searchTrigger, cart: cartProps });
  expect(host.querySelector('[data-slot="site-header-utility-bar-cta"]')).toBe(
    null,
  );
  expect(
    [...slot(host, "site-header-utility-bar-row").children].map((child) =>
      child.getAttribute("data-slot"),
    ),
  ).toEqual(["site-header-utility-bar-search", "site-header-utility-bar-cart"]);
});

test("omits the cart group when the caller passes neither currency nor cart", () => {
  const host = render({
    utilityCta: baseProps.utilityCta,
    search: searchTrigger,
  });
  expect(host.querySelector('[data-slot="site-header-utility-bar-cart"]')).toBe(
    null,
  );
});

test("composes the mini cart inside the cart slot and forwards its props", () => {
  const host = render(baseProps);
  const cartItem = slot(host, "site-header-utility-cart");
  const miniCart = cartItem.querySelector<HTMLElement>(
    '[data-slot="site-header-mini-cart"]',
  );
  expect(miniCart).toBeTruthy();
  const trigger = cartItem.querySelector<HTMLElement>(
    '[data-slot="site-header-mini-cart-trigger"]',
  );
  expect(trigger?.getAttribute("aria-label")).toBe("cart 2");
  expect(cartItem.textContent).toContain("CC training kit");
  expect(cartItem.textContent).toContain("$ 249.00");
  expect(cartItem.textContent).toContain("Go to Cart & Checkout");
  const checkoutLink = cartItem.querySelector<HTMLElement>(
    '[data-slot="site-header-mini-cart-checkout"]',
  );
  expect(checkoutLink?.getAttribute("href")).toBe("/cart");
});

test("renders the currency select before the mini cart with its label, value and default name", () => {
  const host = render({ search: searchTrigger, currency, cart: cartProps });
  const group = slot(host, "site-header-utility-bar-cart");
  expect(
    [...group.children].map((child) => child.getAttribute("data-slot")),
  ).toEqual(["site-header-utility-currency", "site-header-utility-cart"]);
  const trigger = slot(host, "site-header-utility-currency").querySelector(
    '[data-slot="select-trigger"]',
  );
  expect(trigger?.getAttribute("aria-label")).toBe("Currency");
  expect(trigger?.textContent).toBe("USD $");

  const unnamed = renderToStaticMarkup(
    <SiteHeaderUtilityBar
      search={searchTrigger}
      currency={{ value: "eur", options: currency.options }}
    />,
  );
  expect(unnamed).toContain('aria-label="Currency"');
  expect(unnamed).toContain("EUR €");

  const labelled = renderToStaticMarkup(
    <SiteHeaderUtilityBar
      search={searchTrigger}
      currency={{ label: "Moneda", value: "usd", options: currency.options }}
    />,
  );
  expect(labelled).toContain('aria-label="Moneda"');
});

test("lists every currency option and calls onChange with the picked value", async () => {
  const onChange = vi.fn();
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <SiteHeaderUtilityBar
        search={searchTrigger}
        currency={{ ...currency, onChange }}
      />,
    );
  });
  const trigger = host.querySelector<HTMLElement>(
    '[data-slot="site-header-utility-currency"] [data-slot="select-trigger"]',
  );
  if (!trigger) {
    throw new Error("The bar did not render the currency trigger.");
  }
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
  flushSync(() => {
    trigger.dispatchEvent(
      new PointerEvent("pointerdown", {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        button: 0,
      }),
    );
    trigger.dispatchEvent(
      new PointerEvent("pointerup", {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        button: 0,
      }),
    );
    trigger.click();
  });
  const options = [
    ...document.querySelectorAll<HTMLElement>('[role="option"]'),
  ];
  expect(options.map((option) => option.textContent)).toEqual([
    "USD $",
    "EUR €",
  ]);
  const euro = options[1];
  flushSync(() => {
    euro?.dispatchEvent(
      new PointerEvent("pointermove", { bubbles: true, pointerId: 1 }),
    );
    euro?.dispatchEvent(
      new PointerEvent("pointerup", {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        button: 0,
      }),
    );
    euro?.click();
  });
  expect(onChange).toHaveBeenCalledTimes(1);
  element.hasPointerCapture = original.hasPointerCapture;
  element.setPointerCapture = original.setPointerCapture;
  element.releasePointerCapture = original.releasePointerCapture;
  element.scrollIntoView = original.scrollIntoView;
});

test("the bar source ships no product copy, raw color or px step", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "SiteHeaderUtilityBar.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    // `Currency` is the documented default accessible name of the select, so
    // it is the one user-visible string the bar source may carry.
    expect(text, file).not.toMatch(
      /["'](Register for exam|Open search|Cart|Find)["']/,
    );
  }
});
