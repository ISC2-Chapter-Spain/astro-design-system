import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { EmailBrandedFooter } from "./EmailBrandedFooter";
import {
  emailBrandedFooterBand,
  emailBrandedFooterCellStyle,
  emailBrandedFooterHomeHref,
  emailBrandedFooterLegalStyle,
  emailBrandedFooterLinkStyle,
  emailBrandedFooterText,
} from "./types";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../../../../",
);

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

test("renders a table-safe footer with logo, unsubscribe, and web version slots", () => {
  const map = subset();
  const html = renderToStaticMarkup(
    <EmailBrandedFooter
      id="foot"
      unsubscribeHref="https://www.isc2chapter-spain.com/unsubscribe"
      unsubscribeLabel="Cancelar suscripción"
      webVersionHref="https://www.isc2chapter-spain.com/newsletter"
      webVersionLabel="Ver en el navegador"
      legal="ISC2 Chapter Spain. Madrid."
    />,
  );
  expect(html).toContain("<table");
  expect(html).toContain('role="presentation"');
  expect(html).toContain('data-slot="email-branded-footer"');
  expect(html).toContain('id="foot"');
  expect(emailBrandedFooterHomeHref).toBe(homeHref);
  expect(chapterSpainLogoAlt).toBe("ISC2 Chapter Spain");
  expect(html).toContain(`href="${homeHref}"`);
  expect(html).toContain(`src="${chapterSpainLockupOnDarkLogoSrc}"`);
  expect(html).toContain('alt="ISC2 Chapter Spain"');
  expect(html).toContain(
    'href="https://www.isc2chapter-spain.com/unsubscribe"',
  );
  expect(html).toContain(">Cancelar suscripción<");
  expect(html).toContain('href="https://www.isc2chapter-spain.com/newsletter"');
  expect(html).toContain(">Ver en el navegador<");
  expect(html).toContain(">ISC2 Chapter Spain. Madrid.<");
  expect(emailBrandedFooterBand).toBe(map.color.foreground.value);
  expect(emailBrandedFooterText).toBe(map.color.background.value);
  expect(html).toContain(`bgcolor="${map.color.foreground.value}"`);
  expect(html).toContain(`background-color:${map.color.foreground.value}`);
  expect(html).toContain(`color:${map.color.background.value}`);
  expect(html).toContain(`font-family:${map.font.family.value}`);
  expect(html).toContain(`padding:${map.spacing["6"].value}`);
  expect(html).toContain(`border-radius:${map.radius.base.value}`);
  expect(html).not.toContain("box-shadow");
  expect(html).not.toContain("var(");
  expect(html).not.toContain("calc(");
  expect(html).not.toContain(map.unresolved.primary.alternate);
  expect(html).not.toContain("Open Sans");
  expect(html).not.toContain('class="');
  expect(html).not.toContain(`bgcolor="${map.color.primary.value}"`);
});

test("renders only the logo and legal rows when both link pairs are absent", () => {
  const html = renderToStaticMarkup(
    <EmailBrandedFooter legal="ISC2 Chapter Spain. Madrid." />,
  );
  const anchors = html.match(/<a /g) ?? [];
  expect(anchors).toHaveLength(1);
  expect(html).toContain(`href="${homeHref}"`);
  expect(html).toContain(">ISC2 Chapter Spain. Madrid.<");
  expect(html).not.toContain("Unsubscribe");
  expect(html).not.toContain("View in browser");
  expect(html).not.toContain("text-decoration:underline");
  const logoRow = html.indexOf('alt="ISC2 Chapter Spain"');
  const legalRow = html.indexOf(">ISC2 Chapter Spain. Madrid.<");
  expect(logoRow).toBeGreaterThan(-1);
  expect(legalRow).toBeGreaterThan(logoRow);
});

test("renders only the link row whose pair is present", () => {
  const unsubscribeOnly = renderToStaticMarkup(
    <EmailBrandedFooter
      unsubscribeHref="https://www.isc2chapter-spain.com/unsubscribe"
      unsubscribeLabel="Unsubscribe"
      legal="ISC2 Chapter Spain. Madrid."
    />,
  );
  expect(unsubscribeOnly.match(/<a /g) ?? []).toHaveLength(2);
  expect(unsubscribeOnly).toContain(">Unsubscribe<");
  expect(unsubscribeOnly).not.toContain("View in browser");

  const webVersionOnly = renderToStaticMarkup(
    <EmailBrandedFooter
      webVersionHref="https://www.isc2chapter-spain.com/newsletter"
      webVersionLabel="View in browser"
      legal="ISC2 Chapter Spain. Madrid."
    />,
  );
  expect(webVersionOnly.match(/<a /g) ?? []).toHaveLength(2);
  expect(webVersionOnly).toContain(">View in browser<");
  expect(webVersionOnly).not.toContain(">Unsubscribe<");
});

test("pins the fixed brand values and the coupled optional pairs", () => {
  const directory = path.dirname(fileURLToPath(import.meta.url));
  const types = readFileSync(path.join(directory, "types.ts"), "utf8");
  const propsBlock =
    types.match(/export type EmailBrandedFooterProps = \{[\s\S]*?\};/)?.[0] ??
    "";
  expect(propsBlock).toContain("id?: string;");
  expect(propsBlock).toContain("legal: string;");
  expect(propsBlock).not.toMatch(/homeHref|logoSrc|logoAlt/);
  expect(propsBlock).not.toContain("legal?:");
  for (const member of [
    "unsubscribeHref?: never",
    "unsubscribeLabel?: never",
    "webVersionHref?: never",
    "webVersionLabel?: never",
  ]) {
    expect(types).toContain(member);
  }
  expect(types).toMatch(
    /\{ unsubscribeHref: string; unsubscribeLabel: string \}/,
  );
  expect(types).toMatch(
    /\{ webVersionHref: string; webVersionLabel: string \}/,
  );
});

test("a lone pair member renders no row and a removed brand prop renders nothing", () => {
  const loneUnsubscribe = renderToStaticMarkup(
    <EmailBrandedFooter
      legal="ISC2 Chapter Spain. Madrid."
      unsubscribeHref="https://www.isc2chapter-spain.com/unsubscribe"
    />,
  );
  expect(loneUnsubscribe.match(/<a /g) ?? []).toHaveLength(1);
  expect(loneUnsubscribe).not.toContain("unsubscribe");

  const loneWebVersion = renderToStaticMarkup(
    <EmailBrandedFooter
      legal="ISC2 Chapter Spain. Madrid."
      webVersionLabel="View in browser"
    />,
  );
  expect(loneWebVersion.match(/<a /g) ?? []).toHaveLength(1);
  expect(loneWebVersion).not.toContain("View in browser");

  const withBrand = renderToStaticMarkup(
    <EmailBrandedFooter
      legal="ISC2 Chapter Spain. Madrid."
      homeHref="https://example.com"
    />,
  );
  expect(withBrand).not.toContain("example.com");
  expect(withBrand).toContain(`href="${homeHref}"`);
});

test("style helpers match the email subset", () => {
  const map = subset();
  expect(emailBrandedFooterCellStyle()).toEqual({
    backgroundColor: map.color.foreground.value,
    padding: map.spacing["6"].value,
    borderRadius: map.radius.base.value,
  });
  expect(emailBrandedFooterLinkStyle()).toEqual({
    display: "inline-block",
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: map.color.background.value,
    textDecoration: "underline",
    borderRadius: map.radius.base.value,
  });
  expect(emailBrandedFooterLegalStyle()).toEqual({
    margin: "0",
    paddingTop: map.spacing["2"].value,
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: map.color.background.value,
  });
});

test("email branded footer source stays on the subset and bans web-only css", () => {
  const directory = path.dirname(fileURLToPath(import.meta.url));
  const map = subset();
  const deferred = [
    map.unresolved.primary.alternate,
    map.color.muted.value,
    "#274e13",
    "#468145",
    "#14652b",
    "#ebebeb",
  ];
  const types = readFileSync(path.join(directory, "types.ts"), "utf8");
  expect(types).toContain(map.color.foreground.value);
  expect(types).toContain(map.color.background.value);
  expect(types).toContain(map.font.family.value);
  expect(types).toContain(map.spacing["6"].value);
  expect(types).toContain(map.spacing["2"].value);
  expect(types).toContain(map.radius.base.value);
  for (const file of ["types.ts", "EmailBrandedFooter.tsx"]) {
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

function channel(value: number): number {
  const ratio = value / 255;
  return ratio <= 0.03928 ? ratio / 12.92 : ((ratio + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const digits = hex.replace("#", "");
  const red = channel(Number.parseInt(digits.slice(0, 2), 16));
  const green = channel(Number.parseInt(digits.slice(2, 4), 16));
  const blue = channel(Number.parseInt(digits.slice(4, 6), 16));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

test("the dark band and the light text clear 4.5:1", () => {
  const map = subset();
  const band = luminance(map.color.foreground.value);
  const text = luminance(map.color.background.value);
  const ratio = (Math.max(band, text) + 0.05) / (Math.min(band, text) + 0.05);
  expect(emailBrandedFooterBand).toBe("#0a0a0a");
  expect(emailBrandedFooterText).toBe("#ffffff");
  expect(ratio).toBeGreaterThanOrEqual(4.5);
  expect(Number(ratio.toFixed(1))).toBe(19.8);
});
