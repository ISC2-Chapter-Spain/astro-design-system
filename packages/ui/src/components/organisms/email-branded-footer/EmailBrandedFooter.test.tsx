import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { EmailBrandedFooter } from "./EmailBrandedFooter";
import {
  emailBrandedFooterCellStyle,
  emailBrandedFooterLegalStyle,
  emailBrandedFooterLinkStyle,
} from "./types";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../../../../",
);

const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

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
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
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
  expect(html).toContain('href="https://www.isc2chapter-spain.com"');
  expect(html).toContain(`src="${logoSrc}"`);
  expect(html).toContain('alt="ISC2 Chapter Spain"');
  expect(html).toContain(
    'href="https://www.isc2chapter-spain.com/unsubscribe"',
  );
  expect(html).toContain(">Cancelar suscripción<");
  expect(html).toContain('href="https://www.isc2chapter-spain.com/newsletter"');
  expect(html).toContain(">Ver en el navegador<");
  expect(html).toContain(">ISC2 Chapter Spain. Madrid.<");
  expect(html).toContain(`bgcolor="${map.color.muted.value}"`);
  expect(html).toContain(`background-color:${map.color.muted.value}`);
  expect(html).toContain(`color:${map.color.foreground.value}`);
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

test("omits the legal row when legal is absent", () => {
  const html = renderToStaticMarkup(
    <EmailBrandedFooter
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      unsubscribeHref="https://www.isc2chapter-spain.com/unsubscribe"
      unsubscribeLabel="Unsubscribe"
      webVersionHref="https://www.isc2chapter-spain.com/newsletter"
      webVersionLabel="View in browser"
    />,
  );
  expect(html).toContain(">Unsubscribe<");
  expect(html).toContain(">View in browser<");
  expect(html).not.toContain("Madrid");
  expect(html).not.toContain("ISC2 Chapter Spain. Madrid.");
});

test("style helpers match the email subset", () => {
  const map = subset();
  expect(emailBrandedFooterCellStyle()).toEqual({
    backgroundColor: map.color.muted.value,
    padding: map.spacing["6"].value,
    borderRadius: map.radius.base.value,
  });
  expect(emailBrandedFooterLinkStyle()).toEqual({
    display: "inline-block",
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: map.color.foreground.value,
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
    color: map.color.foreground.value,
  });
});

test("email branded footer source stays on the subset and bans web-only css", () => {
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
  expect(types).toContain(map.color.muted.value);
  expect(types).toContain(map.color.foreground.value);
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
