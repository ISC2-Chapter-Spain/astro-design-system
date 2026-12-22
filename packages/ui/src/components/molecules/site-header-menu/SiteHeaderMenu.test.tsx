// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeaderMenu } from "./SiteHeaderMenu";
import type { SiteHeaderMenuColumn } from "./types";

const columns: readonly SiteHeaderMenuColumn[] = [
  {
    heading: "Our Association",
    items: [
      { label: "Who We Are", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
    ],
  },
  {
    items: [
      { label: "Advocacy", href: "/about/advocacy" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    heading: "Programs",
    items: [
      { label: "Workforce Research", href: "/research" },
      {
        label: "Cybersecurity Scholarships",
        href: "https://www.iamcybersafe.org/s/scholarships",
        external: true,
      },
    ],
  },
];

function render(): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(
    <SiteHeaderMenu title="About ISC2" columns={columns} />,
  );
  const panel = document.body.querySelector<HTMLElement>(
    '[data-slot="site-header-menu"]',
  );
  if (!panel) {
    throw new Error("Site header menu did not render.");
  }
  return panel;
}

test("renders the title in the first grid cell and one cell per column", () => {
  const panel = render();
  expect(panel.className).toContain("grid");
  expect(panel.className).toContain("w-full");
  expect(panel.className).toContain("gap-5");
  expect(panel.className).toContain("p-8");
  expect(panel.className).toContain("md:grid-cols-4");
  const cells = [...panel.children];
  expect(cells).toHaveLength(4);
  expect(cells[0]?.getAttribute("data-slot")).toBe("site-header-menu-title");
  expect(cells[0]?.textContent).toBe("About ISC2");
  const columnCells = cells.slice(1);
  expect(columnCells.map((cell) => cell.getAttribute("data-slot"))).toEqual([
    "site-header-menu-column",
    "site-header-menu-column",
    "site-header-menu-column",
  ]);
  for (const cell of columnCells) {
    expect(cell.className).toContain("whitespace-nowrap");
  }
});

test("a column without a heading renders its links and no heading element", () => {
  const panel = render();
  const headings = [...panel.querySelectorAll("h3")];
  expect(headings.map((heading) => heading.textContent)).toEqual([
    "Our Association",
    "Programs",
  ]);
  const bare = panel.children[2];
  expect(bare?.querySelector("h3")).toBeNull();
  expect(
    [...(bare?.querySelectorAll("a") ?? [])].map((a) => a.textContent),
  ).toEqual(["Advocacy", "Contact Us"]);
});

test("an external link opens in a new browsing context", () => {
  const panel = render();
  const external = panel.querySelector(
    'a[href="https://www.iamcybersafe.org/s/scholarships"]',
  );
  expect(external?.getAttribute("target")).toBe("_blank");
  expect(external?.getAttribute("rel")).toBe("noopener noreferrer");
  const internal = panel.querySelector('a[href="/about"]');
  expect(internal?.getAttribute("target")).toBeNull();
  expect(internal?.getAttribute("rel")).toBeNull();
});

test("headings are not focusable controls and every link is a plain anchor", () => {
  const panel = render();
  expect(panel.querySelectorAll("button")).toHaveLength(0);
  expect(panel.querySelectorAll("[tabindex]")).toHaveLength(0);
  expect(panel.querySelectorAll('[role="menuitem"]')).toHaveLength(0);
  expect(panel.querySelectorAll("a")).toHaveLength(6);
  for (const heading of panel.querySelectorAll("h2, h3")) {
    expect(heading.tagName).toMatch(/^H[23]$/);
  }
});

test("the panel renders no inline style attribute", () => {
  const html = renderToStaticMarkup(
    <SiteHeaderMenu title="About ISC2" columns={columns} />,
  );
  expect(html).not.toContain("style=");
});

test("panel links render through the Link atom and keep their own slot", () => {
  const html = renderToStaticMarkup(
    <SiteHeaderMenu title="About ISC2" columns={columns} />,
  );
  const anchors = html.match(/<a [^>]*>/g) ?? [];
  expect(anchors.length).toBeGreaterThan(0);
  for (const anchor of anchors) {
    expect(anchor).toContain('data-slot="site-header-menu-link"');
    expect(anchor).toContain("underline-offset-4");
    expect(anchor).not.toContain("underline ");
    expect(anchor).toContain("block!");
    expect(anchor).toContain("text-inherit!");
  }
});

test("site header menu renders no raw anchor", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(
    path.join(directory, "SiteHeaderMenu.tsx"),
    "utf8",
  );
  expect(source).not.toMatch(/<a[\s>]/);
  expect(source).toContain('from "../../atoms/link"');
});

test("site header menu source ships no product copy, raw px or raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "SiteHeaderMenu.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](About ISC2|Our Association|Programs|Who We Are|Contact Us)["']/,
    );
  }
});
