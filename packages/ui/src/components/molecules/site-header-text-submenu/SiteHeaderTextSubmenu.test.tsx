import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeaderTextSubmenu } from "./SiteHeaderTextSubmenu";
import {
  siteHeaderTextSubmenuLinkVariants,
  siteHeaderTextSubmenuTitleVariants,
  siteHeaderTextSubmenuVariants,
} from "./types";

const links = [
  { label: "Explore Education", href: "/professional-development" },
  { label: "Certifications", href: "/certifications" },
  { label: "Member Benefits", href: "/membership" },
] as const;

test("renders the title as an uppercase h2", () => {
  const html = renderToStaticMarkup(
    <SiteHeaderTextSubmenu title="Build New Expertise" links={links} />,
  );
  expect(html).toContain('data-slot="site-header-text-submenu"');
  expect(html).toContain(
    `<h2 data-slot="site-header-text-submenu-title" class="${siteHeaderTextSubmenuTitleVariants()}">Build New Expertise</h2>`,
  );
  expect(html.match(/<h2/g)).toHaveLength(1);
  expect(html.match(/<h3/g)).toBeNull();
  expect(siteHeaderTextSubmenuTitleVariants().split(" ")).toContain(
    "uppercase",
  );
  expect(siteHeaderTextSubmenuTitleVariants().split(" ")).toContain("text-xs");
  expect(siteHeaderTextSubmenuTitleVariants().split(" ")).toContain(
    "tracking-wide",
  );
});

test("renders the links as a vertical list in the given order with no target or rel", () => {
  const html = renderToStaticMarkup(
    <SiteHeaderTextSubmenu title="Build New Expertise" links={links} />,
  );
  expect(html).toContain('<ul data-slot="site-header-text-submenu-list"');
  expect(html.match(/<ul/g)).toHaveLength(1);
  expect(html.match(/<li>/g)).toHaveLength(links.length);
  const anchors = [
    ...html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/g),
  ];
  expect(anchors.map((match) => match[1])).toEqual(
    links.map((link) => link.href),
  );
  expect(anchors.map((match) => match[2])).toEqual(
    links.map((link) => link.label),
  );
  for (const link of links) {
    expect(html.indexOf(`href="${link.href}"`)).toBeGreaterThan(
      html.indexOf("<ul"),
    );
  }
  expect(html.indexOf('href="/professional-development"')).toBeLessThan(
    html.indexOf('href="/certifications"'),
  );
  expect(html.indexOf('href="/certifications"')).toBeLessThan(
    html.indexOf('href="/membership"'),
  );
  expect(html).not.toContain("target=");
  expect(html).not.toContain("rel=");
});

test("hover resolves the link-blue token and focus-visible the primary ring", () => {
  const linkClasses = siteHeaderTextSubmenuLinkVariants().split(" ");
  expect(linkClasses).toContain("hover:text-link-blue");
  expect(linkClasses).toContain("focus-visible:ring-primary!");
  const html = renderToStaticMarkup(
    <SiteHeaderTextSubmenu title="Build New Expertise" links={links} />,
  );
  const anchorTag = html.match(/<a\b[^>]*>/)?.[0] ?? "";
  expect(anchorTag).toContain("text-foreground");
  expect(anchorTag).toContain("hover:text-link-blue");
  expect(anchorTag).toContain("focus-visible:ring-2");
  expect(anchorTag).toContain("focus-visible:ring-primary!");
});

test("grows with its container and accepts a caller className", () => {
  const root = siteHeaderTextSubmenuVariants().split(" ");
  expect(root).toContain("flex");
  expect(root).toContain("flex-col");
  expect(root.filter((entry) => entry.startsWith("max-w"))).toEqual([]);
  const withClass = renderToStaticMarkup(
    <SiteHeaderTextSubmenu
      title="Build New Expertise"
      links={links}
      className="min-w-0"
    />,
  );
  expect(withClass.match(/class="([^"]*)"/)?.[1]?.split(" ")).toEqual([
    "flex",
    "flex-col",
    "min-w-0",
  ]);
  expect(withClass).not.toContain("style=");
});

test("renders static markup with no client runtime", () => {
  const source = readFileSync(
    path.join(
      process.cwd(),
      "packages/ui/src/components/molecules/site-header-text-submenu/SiteHeaderTextSubmenu.tsx",
    ),
    "utf8",
  );
  expect(source).not.toContain('"use client"');
  expect(source).not.toMatch(
    /\buse(State|Effect|Id|Ref|Callback|Memo|LayoutEffect)\b/,
  );
  const first = renderToStaticMarkup(
    <SiteHeaderTextSubmenu title="Build New Expertise" links={links} />,
  );
  const second = renderToStaticMarkup(
    <SiteHeaderTextSubmenu title="Build New Expertise" links={links} />,
  );
  expect(first).toBe(second);
  expect(first).not.toMatch(/<img[\s>]|<button[\s>]|<input[\s>]/);
});

test("exports the component and its variants from the feature barrel", async () => {
  const barrel = await import("./index");
  expect(barrel.SiteHeaderTextSubmenu).toBe(SiteHeaderTextSubmenu);
  expect(barrel.siteHeaderTextSubmenuVariants).toBe(
    siteHeaderTextSubmenuVariants,
  );
});
