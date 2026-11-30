import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { EmailBrandedHeader } from "./EmailBrandedHeader";
import {
  emailBrandedHeaderCellStyle,
  emailBrandedHeaderLinkStyle,
  emailBrandedHeaderTitleStyle,
} from "./types";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../../../../",
);

const logoSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='32'%3E%3Crect width='120' height='32' fill='%23000000'/%3E%3C/svg%3E";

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
    <EmailBrandedHeader
      id="masthead"
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt="ISC2 Chapter Spain"
      title="Boletín"
    />,
  );
  expect(html.startsWith("<table")).toBe(true);
  expect(html).toContain('role="presentation"');
  expect(html).toContain('data-slot="email-branded-header"');
  expect(html).toContain('id="masthead"');
  expect(html).toContain('href="https://www.isc2chapter-spain.com"');
  expect(html).toContain(`src="${logoSrc}"`);
  expect(html).toContain('alt="ISC2 Chapter Spain"');
  expect(html).toContain(">Boletín<");
  expect(html).toContain(`bgcolor="${map.color.primary.value}"`);
  expect(html).toContain(`background-color:${map.color.primary.value}`);
  expect(html).toContain(`color:${map.color["primary-foreground"].value}`);
  expect(html).toContain(`font-family:${map.font.family.value}`);
  expect(html).toContain(`padding:${map.spacing["6"].value}`);
  expect(html).toContain(`border-radius:${map.radius.base.value}`);
  expect(html).toContain("text-decoration:none");
  expect(html).not.toContain("box-shadow");
  expect(html).not.toContain("var(");
  expect(html).not.toContain("calc(");
  expect(html).not.toContain(map.unresolved.primary.alternate);
  expect(html).not.toContain("Open Sans");
  expect(html).not.toContain('class="');
});

test("omits the title row when the title is absent", () => {
  const html = renderToStaticMarkup(
    <EmailBrandedHeader
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt="ISC2 Chapter Spain"
    />,
  );
  expect(html).toContain('alt="ISC2 Chapter Spain"');
  expect(html).not.toContain("Boletín");
  expect(html).not.toContain("Newsletter");
});

test("style helpers match the email subset", () => {
  const map = subset();
  expect(emailBrandedHeaderCellStyle()).toEqual({
    backgroundColor: map.color.primary.value,
    padding: map.spacing["6"].value,
    borderRadius: map.radius.base.value,
  });
  expect(emailBrandedHeaderLinkStyle()).toEqual({
    display: "inline-block",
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
  expect(types).toContain(map.spacing["6"].value);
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
