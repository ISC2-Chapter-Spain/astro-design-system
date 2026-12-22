// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SearchGuidance } from "./SearchGuidance";
import type { SearchGuidanceProps } from "./types";

const reference: SearchGuidanceProps = {
  tipsLabel: "Try The Following",
  tips: [
    "Check your spelling and try again.",
    "Search for simpler, shorter terms.",
    "Search for something less specific.",
  ],
  recommendedLabel: "ISC2 Recommends",
  recommended: [
    { label: "ISC2 Certification Training", href: "/training" },
    { label: "ISC2 Certifications", href: "/certifications" },
    {
      label: "ISC2 Events and Webinars",
      href: "/professional-development/events",
    },
  ],
  quickLabel: "Quick Access",
  quickLinks: [
    { label: "My Courses", href: "/Dashboard/Courses-Exams" },
    {
      label: "My Certifications",
      href: "https://www.isc2.org/dashboard",
      external: true,
    },
  ],
};

function render(props: SearchGuidanceProps = reference): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(<SearchGuidance {...props} />);
  const guidance = document.body.querySelector<HTMLElement>(
    '[data-slot="search-guidance"]',
  );
  if (!guidance) {
    throw new Error("Search guidance did not render.");
  }
  return guidance;
}

test("renders three labelled regions in DOM order tips, recommended, quick", () => {
  const guidance = render();
  const sections = [...guidance.querySelectorAll<HTMLElement>("section")];
  expect(sections.map((section) => section.dataset.slot)).toEqual([
    "search-guidance-tips",
    "search-guidance-recommended",
    "search-guidance-quick",
  ]);
  expect(
    sections.map((section) => section.querySelector("span")?.textContent),
  ).toEqual(["Try The Following", "ISC2 Recommends", "Quick Access"]);
  for (const section of sections) {
    const label = section.querySelector<HTMLElement>(
      '[data-slot="search-guidance-label"]',
    );
    expect(section.getAttribute("aria-labelledby")).toBe(label?.id);
    expect(label?.id).toBeTruthy();
    expect(label?.tagName).toBe("SPAN");
    expect(section.getAttribute("role")).toBeNull();
    expect(label?.hasAttribute("tabindex")).toBe(false);
    expect(label?.getAttribute("role")).toBeNull();
  }
  expect(
    guidance.querySelector("h1, h2, h3, h4, h5, h6, button, a[tabindex]"),
  ).toBeNull();
});

test("tips are a bulleted list of plain text and links are list items with anchor text", () => {
  const guidance = render();
  const tips = guidance.querySelector<HTMLElement>(
    '[data-slot="search-guidance-tips"] ul',
  );
  expect(tips?.className).toContain("list-disc");
  expect(tips?.className).toContain("list-inside");
  const tipItems = [...(tips?.children ?? [])];
  expect(tipItems.map((item) => item.tagName)).toEqual(["LI", "LI", "LI"]);
  expect(tipItems.map((item) => item.textContent)).toEqual(reference.tips);
  expect(tips?.querySelector("a")).toBeNull();

  const recommended = guidance.querySelectorAll(
    '[data-slot="search-guidance-recommended"] li > a',
  );
  expect(recommended).toHaveLength(3);
  expect(recommended[0]?.textContent).toBe("ISC2 Certification Training");
  expect(recommended[0]?.getAttribute("href")).toBe("/training");
  expect(recommended[0]?.hasAttribute("target")).toBe(false);
  expect(recommended[0]?.hasAttribute("rel")).toBe(false);

  const quick = guidance.querySelectorAll(
    '[data-slot="search-guidance-quick"] li > a',
  );
  expect(quick).toHaveLength(2);
  expect(quick[0]?.textContent).toBe("My Courses");
  const chevrons = [...(quick[0]?.querySelectorAll("svg") ?? [])];
  expect(chevrons).toHaveLength(1);
  expect(chevrons[0]?.getAttribute("aria-hidden")).toBe("true");
  expect(chevrons[0]?.dataset.slot).toBe("search-guidance-chevron");
  expect(quick[1]?.getAttribute("target")).toBe("_blank");
  expect(quick[1]?.getAttribute("rel")).toBe("noopener noreferrer");
  expect(recommended[0]?.querySelector("svg")).toBeNull();
});

test("a group with an empty list is not rendered", () => {
  const guidance = render({ ...reference, tips: [], quickLinks: [] });
  expect(guidance.querySelectorAll("section")).toHaveLength(1);
  expect(
    guidance.querySelector('[data-slot="search-guidance-recommended"]'),
  ).not.toBeNull();
  expect(
    guidance.querySelector('[data-slot="search-guidance-tips"]'),
  ).toBeNull();
  expect(
    guidance.querySelector('[data-slot="search-guidance-quick"]'),
  ).toBeNull();
});

test("the row stacks below the medium breakpoint with quick access first", () => {
  const guidance = render();
  expect(guidance.className).toContain("flex");
  expect(guidance.className).toContain("flex-col");
  expect(guidance.className).toContain("gap-8");
  expect(guidance.className).toContain("px-5");
  expect(guidance.className).toContain("pb-14");
  expect(guidance.className).toContain("md:flex-row");
  expect(guidance.className).toContain("md:px-[7.5rem]");
  expect(guidance.className).toContain("lg:pb-[4.375rem]");
  expect(guidance.className).toContain("xl:px-[9rem]");
  const group = (slot: string) =>
    guidance.querySelector<HTMLElement>(`[data-slot="${slot}"]`)?.className ??
    "";
  expect(group("search-guidance-tips")).toContain("max-md:order-2");
  expect(group("search-guidance-recommended")).toContain("max-md:order-3");
  expect(group("search-guidance-quick")).toContain("max-md:order-1");
  expect(group("search-guidance-tips")).toContain("flex-1");
  expect(
    guidance.querySelector<HTMLElement>(
      '[data-slot="search-guidance-quick"] ul',
    )?.className,
  ).toContain("md:grid-cols-2");
  expect(
    guidance.querySelector<HTMLElement>(
      '[data-slot="search-guidance-recommended"] ul',
    )?.className,
  ).not.toContain("md:grid-cols-2");
});

test("guidance links render through the Link atom without the underline", () => {
  const html = renderToStaticMarkup(<SearchGuidance {...reference} />);
  const anchors = html.match(/<a [^>]*>/g) ?? [];
  expect(anchors.length).toBeGreaterThan(0);
  for (const anchor of anchors) {
    expect(anchor).toContain('data-slot="search-guidance-link"');
    expect(anchor).toContain("underline-offset-4");
    expect(anchor).not.toContain("underline ");
    expect(anchor).toContain("text-foreground");
    expect(anchor).not.toContain("text-primary");
    expect(anchor).toContain("flex!");
  }
});

test("search guidance renders no raw anchor", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(
    path.join(directory, "SearchGuidance.tsx"),
    "utf8",
  );
  expect(source).not.toMatch(/<a[\s>]/);
  expect(source).toContain('from "../../atoms/link"');
});

test("search guidance source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "SearchGuidance.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Try The Following|ISC2 Recommends|Quick Access|My Courses|Check your spelling)[^"']*["']/,
    );
  }
});
