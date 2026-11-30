import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { EmailPostCard } from "./EmailPostCard";
import {
  emailPostCardCellStyle,
  emailPostCardExcerptStyle,
  emailPostCardTitleStyle,
} from "./types";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../../../../",
);

const imageSrc = "https://www.isc2chapter-spain.com/story.png";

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

test("renders a table-safe post card with image, title, excerpt, and CTA", () => {
  const map = subset();
  const html = renderToStaticMarkup(
    <EmailPostCard
      id="story"
      imageSrc={imageSrc}
      imageAlt="Chapter meetup"
      title="Próximo encuentro"
      excerpt="Únete al siguiente evento del capítulo en Madrid."
      href="https://www.isc2chapter-spain.com/events"
      ctaLabel="Leer más"
    />,
  );
  expect(html).toContain("<table");
  expect(html).toContain('role="presentation"');
  expect(html).toContain('data-slot="email-post-card"');
  expect(html).toContain('id="story"');
  expect(html).toContain(`src="${imageSrc}"`);
  expect(html).toContain('alt="Chapter meetup"');
  expect(html).toContain(">Próximo encuentro<");
  expect(html).toContain(">Únete al siguiente evento del capítulo en Madrid.<");
  expect(html).toContain('data-slot="email-button"');
  expect(html).toContain(">Leer más<");
  expect(html).toContain('href="https://www.isc2chapter-spain.com/events"');
  expect(html).toContain(`bgcolor="${map.color.background.value}"`);
  expect(html).toContain(`background-color:${map.color.background.value}`);
  expect(html).toContain(`border:1px solid ${map.color.border.value}`);
  expect(html).toContain(`color:${map.color.foreground.value}`);
  expect(html).toContain(`font-family:${map.font.family.value}`);
  expect(html).toContain(`padding:${map.spacing["4"].value}`);
  expect(html).toContain(`border-radius:${map.radius.base.value}`);
  expect(html).toContain(`bgcolor="${map.color.primary.value}"`);
  expect(html).not.toContain("box-shadow");
  expect(html).not.toContain("var(");
  expect(html).not.toContain("calc(");
  expect(html).not.toContain(map.unresolved.primary.alternate);
  expect(html).not.toContain("Open Sans");
  expect(html).not.toContain('class="');
});

test("style helpers match the email subset", () => {
  const map = subset();
  expect(emailPostCardCellStyle()).toEqual({
    backgroundColor: map.color.background.value,
    border: `1px solid ${map.color.border.value}`,
    padding: map.spacing["4"].value,
    borderRadius: map.radius.base.value,
  });
  expect(emailPostCardTitleStyle()).toEqual({
    margin: "0",
    paddingTop: map.spacing["4"].value,
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1.5",
    color: map.color.foreground.value,
  });
  expect(emailPostCardExcerptStyle()).toEqual({
    margin: "0",
    paddingTop: map.spacing["2"].value,
    paddingBottom: map.spacing["4"].value,
    fontFamily: map.font.family.value,
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
    color: map.color.foreground.value,
  });
});

test("email post card source stays on the subset and bans web-only css", () => {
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
  expect(types).toContain(map.color.background.value);
  expect(types).toContain(map.color.foreground.value);
  expect(types).toContain(map.color.border.value);
  expect(types).toContain(map.font.family.value);
  expect(types).toContain(map.spacing["4"].value);
  expect(types).toContain(map.spacing["2"].value);
  expect(types).toContain(map.radius.base.value);
  for (const file of ["types.ts", "EmailPostCard.tsx"]) {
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
