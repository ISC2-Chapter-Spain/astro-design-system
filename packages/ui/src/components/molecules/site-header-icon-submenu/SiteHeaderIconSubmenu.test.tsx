import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { CertificationIcon } from "../../atoms/certification-icon";
import { SiteHeaderIconSubmenu } from "./SiteHeaderIconSubmenu";
import {
  siteHeaderIconSubmenuDescriptionVariants,
  siteHeaderIconSubmenuImageVariants,
  siteHeaderIconSubmenuItemTitleVariants,
  siteHeaderIconSubmenuLinkVariants,
  siteHeaderIconSubmenuListVariants,
  siteHeaderIconSubmenuTitleVariants,
  siteHeaderIconSubmenuVariants,
} from "./types";

const certificationIcon: ReactNode = (
  <CertificationIcon certification="cc" className="size-6 shrink-0" />
);

const items = [
  {
    icon: { src: "https://cdn.example.com/cc.svg", alt: "" },
    title: "CC",
    description: "Cybersecurity Foundations",
    href: "/training/online-self-paced/cc-online-self-paced",
  },
  {
    icon: { src: "https://cdn.example.com/cissp.svg", alt: "" },
    title: "CISSP",
    description: "Certified Information Systems Security Professional",
    href: "/training/online-self-paced/cissp",
  },
] as const;

test("renders the optional title as an uppercase h2 and omits headings without it", () => {
  const withTitle = renderToStaticMarkup(
    <SiteHeaderIconSubmenu title="Online Self-Paced Courses" items={items} />,
  );
  expect(withTitle).toContain('data-slot="site-header-icon-submenu"');
  expect(withTitle).toContain(
    `<h2 data-slot="site-header-icon-submenu-title" class="${siteHeaderIconSubmenuTitleVariants()}">Online Self-Paced Courses</h2>`,
  );
  expect(withTitle.match(/<h2/g)).toHaveLength(1);
  expect(siteHeaderIconSubmenuTitleVariants().split(" ")).toContain(
    "uppercase",
  );
  expect(siteHeaderIconSubmenuTitleVariants().split(" ")).toContain("text-xs");
  expect(siteHeaderIconSubmenuTitleVariants().split(" ")).toContain(
    "tracking-wide",
  );

  const withoutTitle = renderToStaticMarkup(
    <SiteHeaderIconSubmenu items={items} />,
  );
  expect(withoutTitle).not.toMatch(/<h[1-6][\s>]/);
});

test("renders one anchored grid item per entry in the given order", () => {
  const html = renderToStaticMarkup(
    <SiteHeaderIconSubmenu title="Online Self-Paced Courses" items={items} />,
  );
  const listClasses = siteHeaderIconSubmenuListVariants().split(" ");
  expect(listClasses).toContain("grid");
  expect(listClasses).toContain("grid-cols-2");
  expect(html).toContain(
    `<ul data-slot="site-header-icon-submenu-list" class="${siteHeaderIconSubmenuListVariants()}">`,
  );
  expect(html.match(/<ul/g)).toHaveLength(1);
  expect(html.match(/<li>/g)).toHaveLength(items.length);
  const anchors = [
    ...html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g),
  ];
  expect(anchors.map((match) => match[1])).toEqual(
    items.map((item) => item.href),
  );
  for (const [index, item] of items.entries()) {
    const anchor = html.match(
      new RegExp(`<a\\b[^>]*href="${item.href}"[^>]*>([\\s\\S]*?)<\\/a>`),
    )?.[0];
    expect(anchor).toContain(item.title);
    expect(anchor).toContain(item.description);
    expect(anchors[index][2]).toContain(item.title);
    expect(anchors[index][2]).toContain(item.description);
  }
  expect(html.indexOf(`href="${items[0].href}"`)).toBeLessThan(
    html.indexOf(`href="${items[1].href}"`),
  );
  expect(html).not.toContain("target=");
  expect(html).not.toContain("rel=");
});

test("renders a shipped icon atom and image icons with their required classes", () => {
  const inline = renderToStaticMarkup(
    <SiteHeaderIconSubmenu
      title="Online Self-Paced Courses"
      items={[{ ...items[0], icon: certificationIcon }]}
    />,
  );
  const anchor = inline.match(
    /<a\b[^>]*href="[^"]*"[^>]*>([\s\S]*?)<\/a>/,
  )?.[0];
  expect(anchor).toContain('data-slot="certification-icon"');
  expect(anchor).toContain('class="size-6 shrink-0"');
  expect(anchor).toContain('fill="var(--certification-cc)"');
  expect(inline.match(/data-slot="certification-icon"/g)).toHaveLength(1);
  expect(inline).not.toContain("<img");

  const image = renderToStaticMarkup(
    <SiteHeaderIconSubmenu
      title="Online Self-Paced Courses"
      items={[
        {
          ...items[0],
          icon: { src: "https://cdn.example.com/cc.svg", alt: "CC badge" },
        },
      ]}
    />,
  );
  const imageTag = image.match(/<img\b[^>]*>/)?.[0] ?? "";
  expect(imageTag).toContain('data-slot="site-header-icon-submenu-image"');
  expect(imageTag).toContain('src="https://cdn.example.com/cc.svg"');
  expect(imageTag).toContain('alt="CC badge"');
  expect(imageTag.match(/class="([^"]*)"/)?.[1]?.split(" ")).toContain(
    "object-contain",
  );
  expect(siteHeaderIconSubmenuImageVariants().split(" ")).toContain(
    "object-contain",
  );
  expect(imageTag).toContain("width=");
  expect(imageTag).toContain("height=");
});

test("hover resolves the item color to the link-blue token and focus-visible to the primary ring", () => {
  const linkClasses = siteHeaderIconSubmenuLinkVariants().split(" ");
  expect(linkClasses).toContain("hover:text-link-blue");
  expect(linkClasses).toContain("focus-visible:ring-primary!");
  expect(linkClasses).toContain("flex!");
  const html = renderToStaticMarkup(
    <SiteHeaderIconSubmenu title="Online Self-Paced Courses" items={items} />,
  );
  const anchorTag = html.match(/<a\b[^>]*>/)?.[0] ?? "";
  expect(anchorTag).toContain("text-foreground");
  expect(anchorTag).toContain("hover:text-link-blue");
  expect(anchorTag).toContain("focus-visible:ring-2");
  expect(anchorTag).toContain("focus-visible:ring-primary!");
  expect(html).toContain(
    `data-slot="site-header-icon-submenu-item-title" class="${siteHeaderIconSubmenuItemTitleVariants()}"`,
  );
  expect(html).toContain(
    `data-slot="site-header-icon-submenu-item-description" class="${siteHeaderIconSubmenuDescriptionVariants()}"`,
  );
  expect(siteHeaderIconSubmenuItemTitleVariants().split(" ")).toContain(
    "w-full",
  );
  expect(siteHeaderIconSubmenuDescriptionVariants().split(" ")).toEqual([
    "body-s",
    "text-muted-foreground",
    "line-clamp-2",
  ]);
});

test("accepts a caller className and renders static markup with no client runtime", () => {
  const root = siteHeaderIconSubmenuVariants().split(" ");
  expect(root).toContain("flex");
  expect(root).toContain("flex-col");
  expect(root.filter((entry) => entry.startsWith("max-w"))).toEqual([]);
  const withClass = renderToStaticMarkup(
    <SiteHeaderIconSubmenu
      title="Online Self-Paced Courses"
      items={items}
      className="min-w-0"
    />,
  );
  expect(withClass.match(/class="([^"]*)"/)?.[1]?.split(" ")).toEqual([
    "flex",
    "flex-col",
    "gap-4",
    "min-w-0",
  ]);
  expect(withClass).not.toContain("style=");

  const source = readFileSync(
    path.join(
      process.cwd(),
      "packages/ui/src/components/molecules/site-header-icon-submenu/SiteHeaderIconSubmenu.tsx",
    ),
    "utf8",
  );
  expect(source).not.toContain('"use client"');
  expect(source).not.toMatch(
    /\buse(State|Effect|Id|Ref|Callback|Memo|LayoutEffect)\b/,
  );
  const first = renderToStaticMarkup(
    <SiteHeaderIconSubmenu title="Online Self-Paced Courses" items={items} />,
  );
  const second = renderToStaticMarkup(
    <SiteHeaderIconSubmenu title="Online Self-Paced Courses" items={items} />,
  );
  expect(first).toBe(second);
  expect(first).not.toMatch(/<button[\s>]|<input[\s>]/);
});

test("exports the component and its variants from the feature barrel", async () => {
  const barrel = await import("./index");
  expect(barrel.SiteHeaderIconSubmenu).toBe(SiteHeaderIconSubmenu);
  expect(barrel.siteHeaderIconSubmenuVariants).toBe(
    siteHeaderIconSubmenuVariants,
  );
  expect(barrel.siteHeaderIconSubmenuLinkVariants).toBe(
    siteHeaderIconSubmenuLinkVariants,
  );
});
