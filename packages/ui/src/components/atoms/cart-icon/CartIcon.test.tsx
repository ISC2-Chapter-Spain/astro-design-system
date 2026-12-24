// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { CartIcon as CartIconFromBarrel } from "../../../index";
import { SiteHeaderMiniCart } from "../../organisms/site-header-mini-cart";
import { CartIcon } from "./CartIcon";
import { cartIconClass } from "./types";

const bodyPath =
  "M70.125 70.2306L78.736 36.7694H18.2634L26.8713 70.2306H70.125ZM23.0618 75H73.9341L85 32H12L23.0618 75Z";
const handlePath =
  "M37.8792 14H59.1208L65 16.8343V28H60.1555V19.7754L57.9903 18.7316H39.0097L36.8445 19.7754V28H32V16.8343L37.8792 14Z";

const miniCartProps = {
  subtotal: "$249",
  taxes: "$0",
  total: "$249",
  checkout: { href: "/checkout" },
  items: [
    {
      id: "first",
      name: "Certified in Cybersecurity",
      price: "$249",
      href: "/certifications/cc",
      image: { src: "/images/cc.png", alt: "Certified in Cybersecurity" },
    },
  ],
};

function parseIcon(html: string): HTMLElement {
  document.body.innerHTML = html;
  const svg = document.body.querySelector("svg");
  if (!svg) {
    throw new Error("CartIcon did not render an svg.");
  }
  return svg;
}

function trigger(html: string): HTMLButtonElement {
  document.body.innerHTML = html;
  const button = document.body.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-mini-cart-trigger"]',
  );
  if (!button) {
    throw new Error("The mini cart trigger did not render.");
  }
  return button;
}

test("renders the confirmed markup as one svg with two ordered paths", () => {
  const html = renderToStaticMarkup(<CartIcon />);
  expect(html.match(/<svg/g)).toHaveLength(1);
  const svg = parseIcon(html);
  expect(svg.getAttribute("width")).toBe("20");
  expect(svg.getAttribute("height")).toBe("20");
  expect(svg.getAttribute("viewBox")).toBe("0 0 100 100");
  expect(svg.getAttribute("fill")).toBe("none");
  const paths = Array.from(svg.querySelectorAll("path"));
  expect(paths).toHaveLength(2);
  for (const [index, d] of [bodyPath, handlePath].entries()) {
    expect(paths[index]?.getAttribute("d"), `path ${index}`).toBe(d);
    expect(paths[index]?.getAttribute("fill-rule"), `path ${index}`).toBe(
      "evenodd",
    );
    expect(paths[index]?.getAttribute("clip-rule"), `path ${index}`).toBe(
      "evenodd",
    );
  }
  expect(svg.querySelector("circle")).toBeNull();
  expect(svg.querySelector("rect")).toBeNull();
});

test("both paths paint with currentColor and the icon stays decorative", () => {
  const svg = parseIcon(renderToStaticMarkup(<CartIcon />));
  for (const pathElement of Array.from(svg.querySelectorAll("path"))) {
    expect(pathElement.getAttribute("class")).toBe("fill-current");
    expect(pathElement.getAttribute("stroke")).toBeNull();
  }
  expect(svg.getAttribute("aria-hidden")).toBe("true");
  expect(svg.getAttribute("focusable")).toBe("false");
  expect(svg.querySelector("title")).toBeNull();
  expect(svg.getAttribute("style")).toBeNull();
  expect(svg.getAttribute("class")).toBe(cartIconClass);
  expect(cartIconClass).toBe("size-5 shrink-0");
});

test("className replaces the default utility pair", () => {
  const html = renderToStaticMarkup(<CartIcon className="size-8 shrink-0" />);
  const svg = parseIcon(html);
  expect(svg.getAttribute("class")).toBe("size-8 shrink-0");
  expect(html).not.toContain("size-5");
});

test("the package barrel exports the same component", () => {
  expect(CartIconFromBarrel).toBe(CartIcon);
});

test("the mini cart trigger renders the cart atom with its label and badge", () => {
  const empty = trigger(
    renderToStaticMarkup(<SiteHeaderMiniCart {...miniCartProps} count={0} />),
  );
  expect(empty.getAttribute("aria-label")).toBe("cart");
  expect(
    empty.querySelector('[data-slot="site-header-mini-cart-badge"]'),
  ).toBeNull();

  const two = trigger(
    renderToStaticMarkup(<SiteHeaderMiniCart {...miniCartProps} count={2} />),
  );
  expect(two.getAttribute("aria-label")).toBe("cart 2");
  expect(two.getAttribute("aria-expanded")).toBe("false");
  const badge = two.querySelector('[data-slot="site-header-mini-cart-badge"]');
  expect(badge?.textContent).toBe("2");
  const glyph = two.querySelector("svg");
  expect(glyph?.getAttribute("viewBox")).toBe("0 0 100 100");
  expect(glyph?.getAttribute("aria-hidden")).toBe("true");
  expect(glyph?.getAttribute("class")).toBe(cartIconClass);
  expect(
    Array.from(two.querySelectorAll("svg path")).map((entry) =>
      entry.getAttribute("d"),
    ),
  ).toEqual([bodyPath, handlePath]);
});

test("the mini cart source uses the atom and keeps no local cart helper", () => {
  const source = readFileSync(
    path.join(
      process.cwd(),
      "packages/ui/src/components/organisms/site-header-mini-cart/SiteHeaderMiniCart.tsx",
    ),
    "utf8",
  );
  expect(source).not.toContain("function CartIcon");
  expect(source).not.toContain("M20 35h10");
  expect(source).toContain('from "../../atoms/cart-icon"');
  expect(source).toContain("<CartIcon />");
  expect(source).toContain("function CloseIcon");
});
