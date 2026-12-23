// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Button } from "../../atoms/button";
import { SiteHeaderUtilityBar } from "./SiteHeaderUtilityBar";
import type { SiteHeaderUtilityBarProps } from "./types";

const searchTrigger = (
  <Button variant="ghost" size="icon" aria-label="Open search">
    S
  </Button>
);

const cartGroup = <span data-slot="test-cart">Cart (2)</span>;

const baseProps: SiteHeaderUtilityBarProps = {
  utilityCta: <Button>Register for exam</Button>,
  search: searchTrigger,
  cart: cartGroup,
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
  expect(cart.textContent).toBe("Cart (2)");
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
  expect(host.innerHTML).not.toContain("Cart (2)");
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
    <SiteHeaderUtilityBar search={searchTrigger} cart={cartGroup} />,
  );
  expect(html).toContain('data-slot="site-header-utility-bar-cart"');
  expect(html).toContain("Cart (2)");
});

test("omits the CTA slot when the caller passes no utilityCta", () => {
  const host = render({ search: searchTrigger, cart: cartGroup });
  expect(host.querySelector('[data-slot="site-header-utility-bar-cta"]')).toBe(
    null,
  );
  expect(
    [...slot(host, "site-header-utility-bar-row").children].map((child) =>
      child.getAttribute("data-slot"),
    ),
  ).toEqual(["site-header-utility-bar-search", "site-header-utility-bar-cart"]);
});

test("omits the cart group when the header injects no cart slot", () => {
  const host = render({
    utilityCta: baseProps.utilityCta,
    search: searchTrigger,
  });
  expect(host.querySelector('[data-slot="site-header-utility-bar-cart"]')).toBe(
    null,
  );
});

test("the bar source ships no product copy, raw color or px step", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "SiteHeaderUtilityBar.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Register for exam|Open search|Cart|Currency|Find)["']/,
    );
  }
});
