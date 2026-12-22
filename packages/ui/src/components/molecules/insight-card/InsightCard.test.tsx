import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { InsightCard } from "./InsightCard";

const fixture = {
  href: "/insights/2026/12/encuentro-madrid",
  title: "Encuentro anual del capítulo en Madrid",
  imageSrc: "/images/encuentro.png",
  imageAlt: "Sala del encuentro",
  date: "4 de diciembre de 2026",
  dateTime: "2026-12-04",
};

test("renders one anchor with an image, a date, and a title", () => {
  const html = renderToStaticMarkup(<InsightCard {...fixture} />);
  expect(html.match(/<a /g)).toHaveLength(1);
  expect(html).toContain(`href="${fixture.href}"`);
  expect(html).toContain('data-slot="insight-card"');
  expect(html).toContain("<img");
  expect(html).toContain(`src="${fixture.imageSrc}"`);
  expect(html).toContain(`alt="${fixture.imageAlt}"`);
  expect(html).toContain('loading="lazy"');
  expect(html).toContain('decoding="async"');
  expect(html).toContain("object-cover");
  expect(html).toContain("aspect-square");
  expect(html).toContain("w-20");
  expect(html).toContain("md:w-auto");
  expect(html).toContain("mb-0");
  expect(html).toContain("md:mb-4");
  expect(html).toContain("<time");
  expect(html).toContain(`dateTime="${fixture.dateTime}"`);
  expect(html).toContain(`>${fixture.date}<`);
  expect(html).toContain(fixture.title);
  expect(html).toContain("line-clamp-2");
  expect(html).toContain("flex-row");
  expect(html).toContain("md:flex-col");
  expect(html).toContain("space-x-2");
  expect(html).toContain("md:space-x-0");
  expect(html).toContain("focus-visible:ring-ring");
  expect(html).not.toContain("border-t");
  expect(html).not.toContain("pt-5");
  expect(html).not.toContain("style=");
  expect(html).not.toContain("aria-labelledby");
  expect(html).not.toContain(" id=");
  expect(html).not.toContain('data-slot="insight-card-category"');
  expect(html).not.toContain("•");
  expect(html).not.toMatch(/<h[1-6]/);
});

test("renders the category after a hidden bullet when supplied", () => {
  const html = renderToStaticMarkup(
    <InsightCard {...fixture} category="Article" />,
  );
  expect(html).toContain('data-slot="insight-card-category"');
  expect(html).toContain(">Article<");
  expect(html).toContain('aria-hidden="true"');
  expect(html).toContain("•");
  expect(html).toContain("mx-1");
});

test("ships a decorative image when the alt text is empty", () => {
  const html = renderToStaticMarkup(<InsightCard {...fixture} imageAlt="" />);
  expect(html).toContain('alt=""');
  expect(html).not.toContain("aria-label=");
});

test("draws the top rule only when the caller asks for it", () => {
  const html = renderToStaticMarkup(
    <InsightCard {...fixture} separator={true} />,
  );
  expect(html).toContain("border-t");
  expect(html).toContain("border-border");
  expect(html).toContain("pt-5");
  expect(html).toContain("md:border-none");
  expect(html).toContain("md:pt-0");
});

test("keeps the caller copy in English", () => {
  const html = renderToStaticMarkup(
    <InsightCard
      {...fixture}
      title="Annual chapter meeting in Madrid"
      date="December 4, 2026"
      category="Article"
    />,
  );
  expect(html).toContain("Annual chapter meeting in Madrid");
  expect(html).toContain("December 4, 2026");
  expect(html).not.toContain("Encuentro");
});

test("composes the Link and Image atoms and keeps its own slot and colour", () => {
  const html = renderToStaticMarkup(<InsightCard {...fixture} />);
  const anchor = html.slice(0, html.indexOf(">") + 1);
  expect(anchor).toContain('data-slot="insight-card"');
  expect(anchor).not.toContain('data-slot="link"');
  expect(anchor).toContain("underline-offset-4");
  expect(anchor).not.toContain("underline ");
  expect(anchor).toContain("flex!");
  expect(anchor).toContain("text-inherit!");
  expect(html).toContain('data-slot="insight-card-image"');
  expect(html).toContain(
    'class="block max-w-full absolute inset-0 h-full w-full object-cover"',
  );
  expect(html).toContain('loading="lazy"');
  expect(html).toContain('decoding="async"');
});

test("insight card renders no raw anchor or image", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(path.join(directory, "InsightCard.tsx"), "utf8");
  expect(source).not.toMatch(/<a[\s>]/);
  expect(source).not.toMatch(/<img[\s>]/);
  expect(source).toContain('from "../../atoms/link"');
  expect(source).toContain('from "../../atoms/image"');
});

test("insight card source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "InsightCard.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Encuentro anual|Sala del encuentro|Annual chapter meeting)["']/,
    );
  }
});
