import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { EmailNewsList } from "./EmailNewsList";
import {
  emailNewsListBulletStyle,
  emailNewsListItemStyle,
  emailNewsListLinkStyle,
  emailNewsListTitleStyle,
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

test("renders a table-safe bulleted list of linked news items", () => {
  const map = subset();
  const html = renderToStaticMarkup(
    <EmailNewsList
      id="news"
      title="Enlaces"
      items={[
        {
          label: "Próximo encuentro",
          href: "https://www.isc2chapter-spain.com/events",
        },
        {
          label: "Guía CISSP",
          href: "https://www.isc2chapter-spain.com/cissp",
        },
      ]}
    />,
  );
  expect(html).toContain("<table");
  expect(html).toContain('role="presentation"');
  expect(html).toContain('data-slot="email-news-list"');
  expect(html).toContain('id="news"');
  expect(html).toContain(">Enlaces<");
  expect(html).toContain(">Próximo encuentro<");
  expect(html).toContain(">Guía CISSP<");
  expect(html).toContain('href="https://www.isc2chapter-spain.com/events"');
  expect(html).toContain('href="https://www.isc2chapter-spain.com/cissp"');
  expect(html).toContain("•");
  expect(html).toContain(`color:${map.color.foreground.value}`);
  expect(html).toContain(`font-family:${map.font.family.value}`);
  expect(html).toContain(`padding-top:${map.spacing["2"].value}`);
  expect(html).toContain("text-decoration:underline");
  expect(html).not.toContain("box-shadow");
  expect(html).not.toContain("var(");
  expect(html).not.toContain("calc(");
  expect(html).not.toContain(map.unresolved.primary.alternate);
  expect(html).not.toContain("Open Sans");
  expect(html).not.toContain('class="');
  expect(html).not.toContain(`bgcolor="${map.color.primary.value}"`);
});

test("omits the title row when the title is absent", () => {
  const html = renderToStaticMarkup(
    <EmailNewsList
      items={[
        {
          label: "Next meetup",
          href: "https://www.isc2chapter-spain.com/events",
        },
      ]}
    />,
  );
  expect(html).toContain(">Next meetup<");
  expect(html).not.toContain("Enlaces");
  expect(html).not.toContain("Links");
});

test("style helpers match the email subset", () => {
  const map = subset();
  expect(emailNewsListTitleStyle()).toEqual({
    margin: "0",
    paddingBottom: map.spacing["2"].value,
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: map.color.foreground.value,
  });
  expect(emailNewsListItemStyle()).toEqual({
    paddingTop: map.spacing["2"].value,
  });
  expect(emailNewsListBulletStyle()).toEqual({
    paddingRight: map.spacing["2"].value,
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: map.color.foreground.value,
    verticalAlign: "top",
  });
  expect(emailNewsListLinkStyle()).toEqual({
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: map.color.foreground.value,
    textDecoration: "underline",
  });
});

test("email news list source stays on the subset and bans web-only css", () => {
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
  for (const file of ["types.ts", "EmailNewsList.tsx"]) {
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

test("the news list keeps its raw inline anchor by ADR 0010 and does not compose EmailButton", () => {
  const directory = path.dirname(fileURLToPath(import.meta.url));
  const source = readFileSync(
    path.join(directory, "EmailNewsList.tsx"),
    "utf8",
  );
  expect(source).toContain(
    "<a href={item.href} style={emailNewsListLinkStyle()}>",
  );
  expect(source).not.toContain("EmailButton");
  expect(source).not.toContain("atoms/email-button");
  const adr = readFileSync(
    path.resolve(
      directory,
      "../../../../../..",
      "docs/adr/0010-email-components-keep-tables-inline-styles-and-raw-images.md",
    ),
    "utf8",
  );
  expect(adr).toContain("molecules/email-news-list/EmailNewsList.tsx");
  const exception = adr.slice(
    adr.indexOf("molecules/email-news-list/EmailNewsList.tsx"),
  );
  expect(exception).toContain("EmailButton");
});
