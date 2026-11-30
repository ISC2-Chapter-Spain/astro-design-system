import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { EmailButton } from "./EmailButton";
import { emailButtonCellStyle, emailButtonLinkStyle } from "./types";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../../../../",
);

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

test("renders a table-safe primary link on the email subset", () => {
  const map = subset();
  const html = renderToStaticMarkup(
    <EmailButton id="cta" href="https://www.isc2chapter-spain.com/ds">
      Ver el evento
    </EmailButton>,
  );
  expect(html.startsWith("<table")).toBe(true);
  expect(html).toContain('role="presentation"');
  expect(html).toContain('data-slot="email-button"');
  expect(html).toContain('id="cta"');
  expect(html).toContain('href="https://www.isc2chapter-spain.com/ds"');
  expect(html).toContain(">Ver el evento<");
  expect(html).toContain(`bgcolor="${map.color.primary.value}"`);
  expect(html).toContain(`background-color:${map.color.primary.value}`);
  expect(html).toContain(`color:${map.color["primary-foreground"].value}`);
  expect(html).toContain(`font-family:${map.font.family.value}`);
  expect(html).toContain(
    `padding:${map.spacing["4"].value} ${map.spacing["6"].value}`,
  );
  expect(html).toContain(`border-radius:${map.radius.base.value}`);
  expect(html).toContain("text-decoration:none");
  expect(html).not.toContain("box-shadow");
  expect(html).not.toContain("var(");
  expect(html).not.toContain("calc(");
  expect(html).not.toContain(map.unresolved.primary.alternate);
  expect(html).not.toContain("Open Sans");
  expect(html).not.toContain('class="');
});

test("adds a safe rel when the target opens a new window", () => {
  const html = renderToStaticMarkup(
    <EmailButton href="https://www.isc2.org" target="_blank">
      ISC2
    </EmailButton>,
  );
  expect(html).toContain('target="_blank"');
  expect(html).toContain('rel="noopener noreferrer"');
});

test("keeps an explicit rel when the target opens a new window", () => {
  const html = renderToStaticMarkup(
    <EmailButton href="https://www.isc2.org" target="_blank" rel="noreferrer">
      ISC2
    </EmailButton>,
  );
  expect(html).toContain('rel="noreferrer"');
  expect(html).not.toContain("noopener noreferrer");
});

test("style helpers match the email subset", () => {
  const map = subset();
  expect(emailButtonCellStyle()).toEqual({
    backgroundColor: map.color.primary.value,
    borderRadius: map.radius.base.value,
  });
  expect(emailButtonLinkStyle()).toEqual({
    display: "inline-block",
    padding: `${map.spacing["4"].value} ${map.spacing["6"].value}`,
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: map.color["primary-foreground"].value,
    textDecoration: "none",
    borderRadius: map.radius.base.value,
  });
});

test("email button source stays on the subset and bans web-only css", () => {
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
  expect(types).toContain(map.spacing["4"].value);
  expect(types).toContain(map.spacing["6"].value);
  expect(types).toContain(map.radius.base.value);
  for (const file of ["types.ts", "EmailButton.tsx"]) {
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
