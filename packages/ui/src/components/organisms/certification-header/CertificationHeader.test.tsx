import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { CertificationHeader } from "./CertificationHeader";
import { certificationForeground, certificationIds } from "./types";

test("renders the band action through Link and ships no raw anchor", () => {
  const html = renderToStaticMarkup(<CertificationHeader {...band} />);
  const anchor =
    html.match(
      /<a(?=[^>]*data-slot="certification-header-action")[^>]*>/,
    )?.[0] ?? "";
  expect(anchor).toContain("underline-offset-4");
  for (const entry of [
    "text-inherit!",
    "focus-visible:ring-0!",
    "border-current",
    "outline-current",
  ]) {
    expect(anchor).toContain(entry);
  }
  const tokens = anchor.match(/class="([^"]*)"/)?.[1].split(" ") ?? [];
  expect(tokens).not.toContain("underline");
  for (const entry of [
    "inline-flex",
    "w-full",
    "rounded-sm",
    "border",
    "sm:w-auto",
  ]) {
    expect(tokens).toContain(entry);
  }
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(
    path.join(directory, "CertificationHeader.tsx"),
    "utf8",
  );
  expect(source).not.toContain("<a");
  expect(source).not.toContain("<img");
  expect(source).toContain('from "../../atoms/link"');
});

const band = {
  certification: "cissp",
  title: "Certified Information Systems Security Professional (CISSP)",
  description: "El estándar de referencia para profesionales con experiencia.",
  actionLabel: "Explorar la certificación",
  actionHref: "https://www.isc2.org/certifications",
} as const;

test("renders the certification name and the page action as real text", () => {
  const html = renderToStaticMarkup(<CertificationHeader {...band} />);
  expect(html).toContain('data-slot="certification-header"');
  expect(html).toContain(`>${band.title}</h2>`);
  expect(html).toContain(`>${band.actionLabel}</a>`);
  expect(html).toContain(`href="${band.actionHref}"`);
  expect(html).toMatch(
    /<a(?=[^>]*data-slot="certification-header-action")(?=[^>]*href="https:\/\/www\.isc2\.org\/certifications")[^>]*>Explorar la certificación<\/a>/,
  );
  expect(html).not.toMatch(/<img|<svg|<button/);
  expect(html).not.toContain("style=");
});

test("every certification paints its own band with the paired foreground class", () => {
  for (const certification of certificationIds) {
    const html = renderToStaticMarkup(
      <CertificationHeader {...band} certification={certification} />,
    );
    const section = html.match(/<section[^>]*>/)?.[0] ?? "";
    const foreground = certificationForeground[certification];
    const expected =
      foreground === "dark" ? "text-foreground" : "text-background";
    const other = foreground === "dark" ? "text-background" : "text-foreground";
    expect(section, certification).toContain(
      `bg-certification-${certification}`,
    );
    expect(section, certification).toContain(expected);
    expect(section, certification).not.toContain(other);
    expect(section, certification).not.toMatch(/bg-\[|bg-\(/);
  }
});

test("the pairing data matches the contrast decision in ADR 0005", () => {
  expect(certificationForeground).toEqual({
    cc: "dark",
    sscp: "dark",
    cissp: "light",
    ccsp: "light",
    cgrc: "light",
    csslp: "dark",
    issap: "dark",
    issep: "dark",
    issmp: "light",
  });
  expect([...certificationIds].sort()).toEqual(
    Object.keys(certificationForeground).sort(),
  );
});

test("generates a title id when none is supplied and accepts a layout className", () => {
  const html = renderToStaticMarkup(
    <CertificationHeader {...band} className="mt-6" />,
  );
  const section = html.match(/<section[^>]*>/)?.[0] ?? "";
  const titleId = section.match(/aria-labelledby="([^"]+)"/)?.[1];
  expect(titleId).toBeTruthy();
  expect(html).toContain(`id="${titleId}"`);
  expect(section).toContain("mt-6");
  expect(section).toContain("bg-certification-cissp");
});

test("the description is optional and never renders an empty paragraph", () => {
  const { description: _omitted, ...withoutDescription } = band;
  const html = renderToStaticMarkup(
    <CertificationHeader {...withoutDescription} />,
  );
  expect(html).not.toContain('data-slot="certification-header-description"');
  expect(html).not.toContain("<p");
});

test("stacks on a narrow width and gives the action a focus-visible outline", () => {
  const html = renderToStaticMarkup(<CertificationHeader {...band} />);
  const content =
    html.match(
      /<div[^>]*data-slot="certification-header-content"[^>]*>/,
    )?.[0] ?? "";
  expect(content).toContain("sm:flex");
  expect(content).toContain("sm:items-center");
  expect(content).toContain("sm:justify-between");
  const action =
    html.match(/<a[^>]*data-slot="certification-header-action"[^>]*>/)?.[0] ??
    "";
  expect(action).toContain("w-full");
  expect(action).toContain("sm:w-auto");
  expect(action).toContain("focus-visible:outline-2");
  expect(action).toContain("focus-visible:outline-offset-2");
  expect(action).toContain("focus-visible:outline-current");
});

test("the type rejects a free color prop and an unknown certification", () => {
  // @ts-expect-error The band color comes from the certification token group.
  const painted = <CertificationHeader {...band} color="#9AC23C" />;
  expect(renderToStaticMarkup(painted)).toContain("bg-certification-cissp");
  // @ts-expect-error HCISSP is not one of the nine.
  const unknown = <CertificationHeader {...band} certification="hcissp" />;
  const section =
    renderToStaticMarkup(unknown).match(/<section[^>]*>/)?.[0] ?? "";
  expect(section).not.toContain("bg-certification-");
});

test("certification header source ships no raw color, no token path and no name copy", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "CertificationHeader.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
  const component = readFileSync(
    path.join(directory, "CertificationHeader.tsx"),
    "utf8",
  );
  expect(component).not.toMatch(
    /\b(CISSP|CCSP|CGRC|CSSLP|ISSAP|ISSEP|ISSMP|SSCP|CC)\b/,
  );
  expect(component).not.toMatch(/Explorar la certificación|Capítulo/);
});
