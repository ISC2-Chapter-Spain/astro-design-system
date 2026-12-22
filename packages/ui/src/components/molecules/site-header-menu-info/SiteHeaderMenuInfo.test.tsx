import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeaderMenuInfo } from "./SiteHeaderMenuInfo";
import {
  siteHeaderMenuInfoDescriptionClass,
  siteHeaderMenuInfoTitleClass,
  siteHeaderMenuInfoVariants,
} from "./types";

const fixture = {
  title: "Learning",
  description:
    "ISC2 helps you and your team stay ahead of today's most in-demand cybersecurity skills",
};

test("renders an h2 title followed by a p description with the body classes", () => {
  const html = renderToStaticMarkup(<SiteHeaderMenuInfo {...fixture} />);
  expect(html.startsWith("<div")).toBe(true);
  expect(html).toContain('data-slot="site-header-menu-info"');
  expect(html).toContain(
    `<h2 data-slot="site-header-menu-info-title" class="body-l">${fixture.title}</h2>`,
  );
  expect(html).toContain(
    `<p data-slot="site-header-menu-info-description" class="body-s mt-2">ISC2 helps you and your team stay ahead of today&#x27;s most in-demand cybersecurity skills</p>`,
  );
  expect(html.indexOf("<h2")).toBeLessThan(html.indexOf("<p"));
  expect(html.match(/<h2/g)).toHaveLength(1);
  expect(html.match(/<h3/g)).toBeNull();
  expect(siteHeaderMenuInfoTitleClass).toBe("body-l");
  expect(siteHeaderMenuInfoDescriptionClass).toBe("body-s mt-2");
});

test("grows with its container and carries no fixed maximum width", () => {
  const root = siteHeaderMenuInfoVariants().split(" ");
  expect(root).toContain("flex");
  expect(root).toContain("flex-col");
  expect(root.filter((entry) => entry.startsWith("max-w"))).toEqual([]);
  expect(root.filter((entry) => /^w-(?!full\b)/.test(entry))).toEqual([]);
  expect(root.filter((entry) => entry.includes("width"))).toEqual([]);
  const html = renderToStaticMarkup(<SiteHeaderMenuInfo {...fixture} />);
  expect(html).not.toContain("max-w");
  expect(html).not.toContain("style=");
  const withClass = renderToStaticMarkup(
    <SiteHeaderMenuInfo {...fixture} className="min-w-0" />,
  );
  expect(withClass.match(/class="([^"]*)"/)?.[1]?.split(" ")).toEqual([
    "flex",
    "flex-col",
    "min-w-0",
  ]);
});

test("renders static markup with no client runtime", () => {
  const source = readFileSync(
    path.join(
      process.cwd(),
      "packages/ui/src/components/molecules/site-header-menu-info/SiteHeaderMenuInfo.tsx",
    ),
    "utf8",
  );
  expect(source).not.toContain('"use client"');
  expect(source).not.toMatch(
    /\buse(State|Effect|Id|Ref|Callback|Memo|LayoutEffect)\b/,
  );
  const first = renderToStaticMarkup(<SiteHeaderMenuInfo {...fixture} />);
  const second = renderToStaticMarkup(<SiteHeaderMenuInfo {...fixture} />);
  expect(first).toBe(second);
  expect(first).not.toMatch(/<a[\s>]|<button[\s>]|<img[\s>]|<input[\s>]/);
});

test("exports the component and its variants from the feature barrel", async () => {
  const barrel = await import("./index");
  expect(barrel.SiteHeaderMenuInfo).toBe(SiteHeaderMenuInfo);
  expect(barrel.siteHeaderMenuInfoVariants).toBe(siteHeaderMenuInfoVariants);
});
