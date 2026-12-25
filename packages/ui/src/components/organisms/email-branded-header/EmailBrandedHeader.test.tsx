import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { EmailBrandedHeader } from "./EmailBrandedHeader";
import {
  emailBrandedHeaderCellStyle,
  emailBrandedHeaderHomeHref,
  emailBrandedHeaderLinkStyle,
  emailBrandedHeaderLogoCellStyle,
  emailBrandedHeaderLogoStyle,
  emailBrandedHeaderTitleStyle,
} from "./types";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../../../../",
);

const logoSrc = chapterSpainLockupOnDarkLogoSrc;
const logoAlt = chapterSpainLogoAlt;
const homeHref = "https://www.isc2chapter-spain.com";

type EmailSubset = {
  color: Record<string, { value: string }>;
  font: { family: { value: string } };
  spacing: Record<string, { value: string }>;
  radius: { base: { value: string } };
  unresolved: { primary: { alternate: string } };
};

function subset(): EmailSubset {
  return JSON.parse(
    readFileSync(path.join(root, "emails/subset.json"), "utf8"),
  ) as EmailSubset;
}

test("renders a table-safe masthead with a named logo", () => {
  const map = subset();
  const html = renderToStaticMarkup(
    <EmailBrandedHeader id="masthead" title="Boletín" />,
  );
  expect(html).toContain("<table");
  expect(html).toContain('role="presentation"');
  expect(html).toContain('data-slot="email-branded-header"');
  expect(html).toContain('id="masthead"');
  expect(html).toContain(`href="${homeHref}"`);
  expect(html).toContain(`src="${logoSrc}"`);
  expect(html).toContain(`alt="${logoAlt}"`);
  expect(logoAlt).toBe("ISC2 Chapter Spain");
  expect(emailBrandedHeaderHomeHref).toBe(homeHref);
  expect(html).toContain(">Boletín<");
  expect(html).toContain(`bgcolor="${map.color.primary.value}"`);
  expect(html).toContain(`background-color:${map.color.primary.value}`);
  expect(html).toContain(`color:${map.color["primary-foreground"].value}`);
  expect(html).toContain(`font-family:${map.font.family.value}`);
  expect(html).toContain(`border-radius:${map.radius.base.value}`);
  expect(html).toContain("text-decoration:none");
  expect(html).not.toContain("box-shadow");
  expect(html).not.toContain("var(");
  expect(html).not.toContain("calc(");
  expect(html).not.toContain(map.unresolved.primary.alternate);
  expect(html).not.toContain("Open Sans");
  expect(html).not.toContain('class="');
});

test("pins the full-width band, logo inset, and centered title geometry", () => {
  const map = subset();
  const html = renderToStaticMarkup(<EmailBrandedHeader title="Boletín" />);
  const rootTag = html.match(/^<table[^>]*>/)?.[0] ?? "";
  expect(rootTag).toContain('width="100%"');
  expect(rootTag).not.toMatch(/max-width|margin|border-radius/);
  const bandCell = html.match(/<td[^>]*bgcolor="[^"]+"[^>]*>/)?.[0] ?? "";
  expect(bandCell).toContain(`bgcolor="${map.color.primary.value}"`);
  expect(bandCell).toContain(`background-color:${map.color.primary.value}`);
  expect(bandCell).not.toMatch(/padding(?:-(?:left|right|top|bottom))?:/);
  const logoCellTag = html.match(/<td[^>]*>\s*<a /)?.[0] ?? "";
  expect(logoCellTag).toContain('align="center"');
  expect(logoCellTag).not.toContain("bgcolor");
  const logoCellStyle = logoCellTag.match(/style="([^"]*)"/)?.[1] ?? "";
  for (const side of ["left", "right", "top", "bottom"]) {
    expect(logoCellStyle).toContain(
      `padding-${side}:${map.spacing["1"].value}`,
    );
  }
  const imageTag = html.match(/<img[^>]*>/)?.[0] ?? "";
  expect(imageTag).toContain("display:block");
  expect(imageTag).toContain("margin:0 auto");
  expect(imageTag).toContain("border:0");
  const titleCell = html.match(
    /<td align="center" style="([^"]*)">([^<]*)<\/td>/,
  );
  expect(titleCell?.[1]).toContain("text-align:center");
  expect(titleCell?.[2]).toBe("Boletín");
  const sideWidths = [...html.matchAll(/<td width="([^"]+)"><\/td>/g)].map(
    (match) => match[1],
  );
  expect(sideWidths).toHaveLength(2);
  expect(sideWidths[0]).toBe(sideWidths[1]);
  expect(sideWidths[0]).not.toBe("");
});

test("omits the title row when the title is absent", () => {
  const html = renderToStaticMarkup(<EmailBrandedHeader />);
  expect(html).toContain('alt="ISC2 Chapter Spain"');
  expect(html).not.toContain("Boletín");
  expect(html).not.toContain("Newsletter");
  expect([...html.matchAll(/<td align="center"[^>]*>/g)]).toHaveLength(1);
  expect(html).not.toContain('width="25%"');
  expect(html).not.toContain("text-align:center");
});

test("fixes the brand values and removes the three brand props", () => {
  const directory = path.dirname(fileURLToPath(import.meta.url));
  const html = renderToStaticMarkup(<EmailBrandedHeader title="Boletín" />);
  expect(html).toContain('href="https://www.isc2chapter-spain.com"');
  expect(html).toContain(`src="${chapterSpainLockupOnDarkLogoSrc}"`);
  expect(html).toContain('alt="ISC2 Chapter Spain"');
  const types = readFileSync(path.join(directory, "types.ts"), "utf8");
  const propsBlock = types.match(
    /export type EmailBrandedHeaderProps = \{[\s\S]*?\};/,
  )?.[0];
  expect(propsBlock).toBeDefined();
  expect(propsBlock).toContain("id?: string;");
  expect(propsBlock).toContain("title?: string;");
  for (const removed of ["homeHref", "logoSrc", "logoAlt"]) {
    expect(propsBlock, removed).not.toContain(removed);
  }
});

test("the removed brand props are a type error for callers", () => {
  const markup = renderToStaticMarkup(
    // @ts-expect-error homeHref, logoSrc and logoAlt are no longer props.
    <EmailBrandedHeader homeHref="https://example.com" logoAlt="Other" />,
  );
  expect(markup).toContain('href="https://www.isc2chapter-spain.com"');
  expect(markup).toContain('alt="ISC2 Chapter Spain"');
});

test("style helpers match the email subset", () => {
  const map = subset();
  expect(emailBrandedHeaderCellStyle()).toEqual({
    backgroundColor: map.color.primary.value,
    borderRadius: map.radius.base.value,
  });
  expect(emailBrandedHeaderLogoCellStyle()).toEqual({
    paddingLeft: map.spacing["1"].value,
    paddingRight: map.spacing["1"].value,
    paddingTop: map.spacing["1"].value,
    paddingBottom: map.spacing["1"].value,
  });
  expect(emailBrandedHeaderLogoStyle()).toEqual({
    display: "block",
    margin: "0 auto",
    border: "0",
    outline: "none",
    textDecoration: "none",
  });
  expect(emailBrandedHeaderLinkStyle()).toEqual({
    display: "block",
    width: "100%",
    textDecoration: "none",
    borderRadius: map.radius.base.value,
  });
  expect(emailBrandedHeaderTitleStyle()).toEqual({
    margin: "0",
    paddingTop: map.spacing["2"].value,
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: map.color["primary-foreground"].value,
    textAlign: "center",
  });
});

test("email branded header source stays on the subset and bans web-only css", () => {
  const directory = path.dirname(fileURLToPath(import.meta.url));
  const map = subset();
  const deferred = [
    map.unresolved.primary.alternate,
    "#274e13",
    "#468145",
    "#14652b",
    "#ebebeb",
  ];
  const types = readFileSync(path.join(directory, "types.ts"), "utf8");
  expect(types).toContain(map.color.primary.value);
  expect(types).toContain(map.color["primary-foreground"].value);
  expect(types).toContain(map.font.family.value);
  expect(types).toContain(map.spacing["1"].value);
  expect(types).toContain(map.spacing["2"].value);
  expect(types).toContain(map.radius.base.value);
  for (const file of ["types.ts", "EmailBrandedHeader.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/box-shadow|var\(|calc\(/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius)|semantic\.(color|font|radius|spacing)/,
    );
    for (const hex of deferred) {
      expect(text.toLowerCase(), file).not.toContain(hex.toLowerCase());
    }
  }
});
