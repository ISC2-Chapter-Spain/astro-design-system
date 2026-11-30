import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { EmailShareRow } from "./EmailShareRow";
import {
  emailShareRowCellStyle,
  emailShareRowTitleStyle,
} from "./types";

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

test("renders a table-safe row of share URL buttons", () => {
  const map = subset();
  const html = renderToStaticMarkup(
    <EmailShareRow
      id="share"
      title="Compartir"
      items={[
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
        },
        {
          label: "X",
          href: "https://twitter.com/intent/tweet?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
        },
      ]}
    />,
  );
  expect(html).toContain("<table");
  expect(html).toContain('role="presentation"');
  expect(html).toContain('data-slot="email-share-row"');
  expect(html).toContain('id="share"');
  expect(html).toContain(">Compartir<");
  expect(html).toContain(">LinkedIn<");
  expect(html).toContain(">X<");
  expect(html).toContain('data-slot="email-button"');
  expect(html).toContain(
    'href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.isc2chapter-spain.com"',
  );
  expect(html).toContain(
    'href="https://twitter.com/intent/tweet?url=https%3A%2F%2Fwww.isc2chapter-spain.com"',
  );
  expect(html).toContain(`bgcolor="${map.color.primary.value}"`);
  expect(html).toContain(`color:${map.color["primary-foreground"].value}`);
  expect(html).toContain(`color:${map.color.foreground.value}`);
  expect(html).toContain(`font-family:${map.font.family.value}`);
  expect(html).toContain(`padding-left:${map.spacing["2"].value}`);
  expect(html).not.toContain("box-shadow");
  expect(html).not.toContain("var(");
  expect(html).not.toContain("calc(");
  expect(html).not.toContain(map.unresolved.primary.alternate);
  expect(html).not.toContain("Open Sans");
  expect(html).not.toContain('class="');
});

test("omits the title row when the title is absent", () => {
  const html = renderToStaticMarkup(
    <EmailShareRow
      items={[
        {
          label: "Share",
          href: "https://www.isc2chapter-spain.com",
        },
      ]}
    />,
  );
  expect(html).toContain(">Share<");
  expect(html).toContain('data-slot="email-button"');
  expect(html).not.toContain("Compartir");
  expect(html).not.toContain(">Share this<");
});

test("style helpers match the email subset", () => {
  const map = subset();
  expect(emailShareRowTitleStyle()).toEqual({
    margin: "0",
    paddingBottom: map.spacing["2"].value,
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: map.color.foreground.value,
  });
  expect(emailShareRowCellStyle({ first: true })).toEqual({
    paddingLeft: "0",
    verticalAlign: "top",
  });
  expect(emailShareRowCellStyle({ first: false })).toEqual({
    paddingLeft: map.spacing["2"].value,
    verticalAlign: "top",
  });
});

test("email share row source stays on the subset and bans web-only css", () => {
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
  expect(types).toContain(map.color.foreground.value);
  expect(types).toContain(map.font.family.value);
  expect(types).toContain(map.spacing["2"].value);
  for (const file of ["types.ts", "EmailShareRow.tsx"]) {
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
