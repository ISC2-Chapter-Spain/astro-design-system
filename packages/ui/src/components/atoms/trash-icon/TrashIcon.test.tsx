// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { TrashIcon as TrashIconFromBarrel } from "../../../index";
import { SiteHeaderMiniCart } from "../../organisms/site-header-mini-cart";
import { TrashIcon } from "./TrashIcon";
import { trashIconClass } from "./types";

const binPath =
  "M5 5.80005V15.6L7.2 17.4H12.9L15.1 15.6V5.80005H5ZM13.3 14.7L12 15.8H7.9L6.6 14.7V7.50005H13.3V14.7Z";
const lidPath =
  "M15.3002 3.09995H12.9002L12.1002 2.19995H7.9002L7.1002 3.09995H4.7002L3.7002 4.69995H16.3002L15.3002 3.09995Z";
const crossPath = "M5 5l10 10M15 5 5 15";

const miniCartProps = {
  count: 1,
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
    throw new Error("TrashIcon did not render an svg.");
  }
  return svg;
}

test("renders the confirmed markup as one svg with two ordered paths", () => {
  const html = renderToStaticMarkup(<TrashIcon />);
  expect(html.match(/<svg/g)).toHaveLength(1);
  const svg = parseIcon(html);
  expect(svg.getAttribute("width")).toBe("24");
  expect(svg.getAttribute("height")).toBe("24");
  expect(svg.getAttribute("viewBox")).toBe("0 0 20 20");
  expect(svg.getAttribute("fill")).toBe("none");
  const paths = Array.from(svg.querySelectorAll("path"));
  expect(paths).toHaveLength(2);
  expect(paths[0]?.getAttribute("d")).toBe(binPath);
  expect(paths[0]?.getAttribute("fill-rule")).toBe("evenodd");
  expect(paths[0]?.getAttribute("clip-rule")).toBe("evenodd");
  expect(paths[1]?.getAttribute("d")).toBe(lidPath);
  expect(paths[1]?.getAttribute("fill-rule")).toBeNull();
  expect(paths[1]?.getAttribute("clip-rule")).toBeNull();
});

test("both paths paint with currentColor and the icon stays decorative", () => {
  const svg = parseIcon(renderToStaticMarkup(<TrashIcon />));
  for (const pathElement of Array.from(svg.querySelectorAll("path"))) {
    expect(pathElement.getAttribute("class")).toBe("fill-current");
  }
  expect(svg.getAttribute("aria-hidden")).toBe("true");
  expect(svg.getAttribute("focusable")).toBe("false");
  expect(svg.querySelector("title")).toBeNull();
  expect(svg.getAttribute("style")).toBeNull();
  expect(svg.getAttribute("class")).toBe(trashIconClass);
});

test("className replaces the default utility pair", () => {
  const svg = parseIcon(renderToStaticMarkup(<TrashIcon className="size-5" />));
  expect(svg.getAttribute("class")).toBe("size-5");
});

test("the package barrel exports the same component", () => {
  expect(TrashIconFromBarrel).toBe(TrashIcon);
});

test("the mini cart remove button renders the trash glyph and keeps its behaviour", () => {
  const onRemoveItem = vi.fn();
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <SiteHeaderMiniCart {...miniCartProps} onRemoveItem={onRemoveItem} />,
    );
  });
  const remove = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-mini-cart-remove"]',
  );
  if (!remove) {
    throw new Error("The mini cart remove button did not render.");
  }
  expect(remove.getAttribute("aria-label")).toBe("Delete product");
  const glyph = remove.querySelector("svg");
  expect(glyph?.getAttribute("viewBox")).toBe("0 0 20 20");
  const removePaths = Array.from(remove.querySelectorAll("path"));
  expect(removePaths.map((entry) => entry.getAttribute("d"))).toEqual([
    binPath,
    lidPath,
  ]);
  flushSync(() => {
    remove.click();
  });
  expect(onRemoveItem).toHaveBeenCalledWith("first");
  root.unmount();
});

test("the mini cart close button keeps the cross glyph", () => {
  const markup = renderToStaticMarkup(
    <SiteHeaderMiniCart {...miniCartProps} open />,
  );
  document.body.innerHTML = markup;
  const close = document.body.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-mini-cart-close"]',
  );
  if (!close) {
    throw new Error("The mini cart close button did not render.");
  }
  expect(close.getAttribute("aria-label")).toBe("Close");
  expect(close.getAttribute("title")).toBe("Close");
  expect(close.querySelectorAll("path")).toHaveLength(1);
  expect(close.querySelector("path")?.getAttribute("d")).toBe(crossPath);
  expect(close.querySelector("circle")).toBeNull();
});

test("the mini cart source keeps one cross helper named CloseIcon", () => {
  const source = readFileSync(
    path.join(
      process.cwd(),
      "packages/ui/src/components/organisms/site-header-mini-cart/SiteHeaderMiniCart.tsx",
    ),
    "utf8",
  );
  expect(source).not.toContain("function DeleteIcon");
  expect(source).toContain("function CloseIcon");
  expect(source).toContain("<TrashIcon");
});
