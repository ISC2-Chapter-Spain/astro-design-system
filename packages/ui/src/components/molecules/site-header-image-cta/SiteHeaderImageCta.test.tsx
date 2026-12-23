import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeaderImageCta } from "./SiteHeaderImageCta";
import {
  siteHeaderImageCtaBodyVariants,
  siteHeaderImageCtaImageVariants,
  siteHeaderImageCtaLinkTextVariants,
  siteHeaderImageCtaOverlayVariants,
  siteHeaderImageCtaTitleVariants,
  siteHeaderImageCtaVariants,
} from "./types";

const image = {
  src: "https://cdn.example.com/ai-security-academy.jpg",
  alt: "",
};

const props = {
  href: "/professional-development/ai-security-academy",
  title: "New: ISC2 AI Security Academy",
  linkText: "Explore Flexible Learning",
  image,
};

function classesOf(html: string, slot: string): string[] {
  const tag =
    html.match(new RegExp(`<[^>]+data-slot="${slot}"[^>]*>`))?.[0] ?? "";
  return tag.match(/class="([^"]*)"/)?.[1]?.split(" ") ?? [];
}

test("renders the whole block as one anchor with the reference classes", () => {
  const html = renderToStaticMarkup(<SiteHeaderImageCta {...props} />);
  expect(html.match(/<a\b/g)).toHaveLength(1);
  expect(html).not.toMatch(/<button[\s>]/);
  const anchor = html.match(/<a\b[^>]*>/)?.[0] ?? "";
  expect(anchor).toContain(`href="${props.href}"`);
  expect(anchor).toContain('data-slot="site-header-image-cta"');

  const root = siteHeaderImageCtaVariants().split(" ");
  for (const expected of [
    "group",
    "flex!",
    "relative",
    "bg-dark-blue",
    "rounded-lg!",
    "aspect-square",
    "w-full",
    "max-w-246",
    "max-h-246",
    "overflow-hidden",
  ]) {
    expect(root).toContain(expected);
  }
  expect(root).not.toContain("underline");
  expect(root.filter((entry) => entry.startsWith("min-h"))).toEqual([]);
});

test("renders the image with object-cover inside a square box with no minimum height", () => {
  const html = renderToStaticMarkup(<SiteHeaderImageCta {...props} />);
  const imageTag = html.match(/<img\b[^>]*>/)?.[0] ?? "";
  expect(imageTag).toContain(`src="${image.src}"`);
  expect(imageTag).toContain('alt=""');
  expect(imageTag).toContain('decoding="async"');
  const imageClasses = imageTag.match(/class="([^"]*)"/)?.[1]?.split(" ") ?? [];
  expect(imageClasses).toEqual(
    expect.arrayContaining([
      "block",
      "max-w-full",
      "w-full",
      "h-full",
      "object-cover",
    ]),
  );
  expect(imageClasses).toEqual(
    expect.arrayContaining(siteHeaderImageCtaImageVariants().split(" ")),
  );
  expect(siteHeaderImageCtaVariants()).not.toContain("min-h-");
  expect(html).not.toContain("style=");
});

test("renders the overlay span as a sibling of the image and resolves the gradient from #000", () => {
  const html = renderToStaticMarkup(<SiteHeaderImageCta {...props} />);
  expect(html).toMatch(
    /<a\b[^>]*><span\b[^>]*data-slot="site-header-image-cta-overlay"[^>]*><\/span><img\b/,
  );
  expect(classesOf(html, "site-header-image-cta-overlay")).toEqual(
    siteHeaderImageCtaOverlayVariants().split(" "),
  );
  for (const expected of [
    "absolute",
    "inset-0",
    "bg-gradient-to-t",
    "from-black-100",
    "z-1",
  ]) {
    expect(siteHeaderImageCtaOverlayVariants().split(" ")).toContain(expected);
  }

  execSync("node scripts/tokens.mjs build", {
    cwd: process.cwd(),
    stdio: "pipe",
  });
  const css = readFileSync(
    path.join(process.cwd(), "packages/ui/dist/tokens.theme.css"),
    "utf8",
  );
  expect(css).toMatch(/--black-100:\s*#000000;/i);
  expect(css).toContain("--color-black-100: var(--black-100);");
  expect(css).toMatch(/--dark-blue:\s*#0b2d5b;/i);
  expect(css).toContain("--color-dark-blue: var(--dark-blue);");
  expect(css).toMatch(/--white-00:\s*#ffffff;/i);
  expect(css).toContain("--color-white-00: var(--white-00);");

  const utilities = readFileSync(
    path.join(process.cwd(), "packages/ui/src/styles/utilities.css"),
    "utf8",
  );
  for (const rule of [".max-w-246", ".max-h-246", ".w-214"]) {
    expect(utilities).toContain(rule);
  }
  expect(utilities).toMatch(/\.max-w-246\s*\{\s*max-width:\s*15\.375rem;/);
  expect(utilities).toMatch(/\.max-h-246\s*\{\s*max-height:\s*15\.375rem;/);
  expect(utilities).toMatch(/\.w-214\s*\{\s*width:\s*13\.375rem;/);
  for (const name of [
    "tracking-promo-banner-heading",
    "tracking-promo-banner-link",
    "focus-underline-dark-green",
    "cta",
    "with-chevron",
  ]) {
    expect(utilities).toContain(`@utility ${name}`);
  }
});

test("renders title and link text inside the absolute bottom block in order", () => {
  const html = renderToStaticMarkup(<SiteHeaderImageCta {...props} />);
  expect(classesOf(html, "site-header-image-cta-body")).toEqual(
    siteHeaderImageCtaBodyVariants().split(" "),
  );
  for (const expected of [
    "absolute",
    "left-4",
    "right-4",
    "bottom-4",
    "z-1",
    "overflow-hidden",
    "text-white-00",
  ]) {
    expect(siteHeaderImageCtaBodyVariants().split(" ")).toContain(expected);
  }

  expect(html).toContain(
    `<h2 data-slot="site-header-image-cta-title" class="${siteHeaderImageCtaTitleVariants()}">${props.title}</h2>`,
  );
  expect(siteHeaderImageCtaTitleVariants().split(" ")).toEqual([
    "mb-4",
    "body-l",
    "tracking-promo-banner-heading",
    "font-normal",
    "w-214",
    "line-clamp-2",
  ]);
  expect(html).toContain(
    `<p data-slot="site-header-image-cta-link-text" class="${siteHeaderImageCtaLinkTextVariants()}">${props.linkText}</p>`,
  );
  expect(siteHeaderImageCtaLinkTextVariants().split(" ")).toEqual([
    "cta",
    "tracking-promo-banner-link",
    "mt-4",
    "sm:mt-0",
    "focus-underline-dark-green",
    "with-chevron",
    "group-focus-visible:underline",
  ]);
  expect(html.indexOf("<h2")).toBeLessThan(html.indexOf("<p"));

  const h3 = renderToStaticMarkup(
    <SiteHeaderImageCta {...props} titleAs="h3" />,
  );
  expect(h3).toMatch(/<h3\b[^>]*data-slot="site-header-image-cta-title"/);
  expect(h3).not.toMatch(/<h2\b/);
  expect(renderToStaticMarkup(<SiteHeaderImageCta {...props} />)).toMatch(
    /<h2\b/,
  );
});

test("accepts a caller className and renders static markup with no client runtime", async () => {
  const withClass = renderToStaticMarkup(
    <SiteHeaderImageCta {...props} className="min-w-0" />,
  );
  const rootClasses =
    withClass.match(/<a\b[^>]*class="([^"]*)"/)?.[1]?.split(" ") ?? [];
  expect(rootClasses[rootClasses.length - 1]).toBe("min-w-0");
  expect(withClass).not.toContain("style=");

  const source = readFileSync(
    path.join(
      process.cwd(),
      "packages/ui/src/components/molecules/site-header-image-cta/SiteHeaderImageCta.tsx",
    ),
    "utf8",
  );
  expect(source).not.toContain('"use client"');
  expect(source).not.toMatch(
    /\buse(State|Effect|Id|Ref|Callback|Memo|LayoutEffect)\b/,
  );
  const first = renderToStaticMarkup(<SiteHeaderImageCta {...props} />);
  const second = renderToStaticMarkup(<SiteHeaderImageCta {...props} />);
  expect(first).toBe(second);

  const barrel = await import("./index");
  expect(barrel.SiteHeaderImageCta).toBe(SiteHeaderImageCta);
  expect(barrel.siteHeaderImageCtaVariants).toBe(siteHeaderImageCtaVariants);
  expect(barrel.siteHeaderImageCtaOverlayVariants).toBe(
    siteHeaderImageCtaOverlayVariants,
  );
});
