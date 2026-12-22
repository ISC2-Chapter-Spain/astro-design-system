import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { EventCard } from "./EventCard";
import { eventCardVariants } from "./types";

const fixture = {
  href: "/events/security-congress-2027",
  title: "Security Congress 2027",
  imageSrc: "/images/security-congress.png",
  imageAlt: "Audience at the chapter congress",
  badgeLabel: "Event",
  details: [
    { label: "Event Location", value: "TBD" },
    { label: "Date", value: "October 11 - 13, 2027" },
  ],
};

test("renders one anchor with the card surface and the positioned square image", () => {
  const html = renderToStaticMarkup(<EventCard {...fixture} />);
  expect(html.match(/<a /g)).toHaveLength(1);
  expect(html).toContain(`href="${fixture.href}"`);
  expect(html).toContain('data-slot="event-card"');
  for (const entry of [
    "relative",
    "flex!",
    "w-full",
    "flex-col",
    "rounded-lg!",
    "bg-card",
    "px-6",
    "pb-10",
    "text-card-foreground!",
    "shadow-xl",
    "hover:shadow-2xl",
    "focus-visible:ring-2",
    "focus-visible:ring-ring",
  ]) {
    expect(eventCardVariants().split(" ")).toContain(entry);
  }
  expect(html).toContain("<img");
  expect(html).toContain(`src="${fixture.imageSrc}"`);
  expect(html).toContain(`alt="${fixture.imageAlt}"`);
  expect(html).toContain('loading="lazy"');
  expect(html).toContain('decoding="async"');
  expect(html).toContain('width="272"');
  expect(html).toContain('height="272"');
  expect(html).toContain("aspect-square");
  expect(html).toContain("object-cover");
  expect(html).toContain("h-68");
  expect(html).toContain("w-68");
  expect(html).toContain("left-1/2");
  expect(html).toContain("-translate-x-1/2");
  expect(html).toContain("top-5");
  expect(html).toContain("sm:top-9");
  expect(html).toContain("md:top-5");
  expect(html).not.toContain("style=");
});

test("composes the Link and Image atoms without giving up the card look", () => {
  const html = renderToStaticMarkup(<EventCard {...fixture} />);
  const anchor = html.slice(0, html.indexOf("\u003e") + 1);
  expect(anchor).toContain('data-slot="event-card"');
  expect(anchor).not.toContain('data-slot="link"');
  expect(anchor).toContain("underline-offset-4");
  expect(anchor).not.toContain("underline ");
  for (const override of ["flex!", "rounded-lg!", "text-card-foreground!"]) {
    expect(eventCardVariants().split(" ")).toContain(override);
  }
  expect(html).toContain('data-slot="event-card-image"');
  expect(html).toContain(
    'class="block max-w-full absolute top-5 left-1/2 h-68 w-68 max-w-none!',
  );
});

test("event card renders no raw anchor or image", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(path.join(directory, "EventCard.tsx"), "utf8");
  expect(source).not.toContain("<a");
  expect(source).not.toContain("<img");
  expect(source).toContain('from "../../atoms/link"');
  expect(source).toContain('from "../../atoms/image"');
});

test("pins the badge in the top-left corner and renders it through Badge", () => {
  const html = renderToStaticMarkup(<EventCard {...fixture} />);
  expect(html).toContain('data-slot="event-card-badge"');
  for (const entry of ["absolute", "top-6", "left-6", "flex-wrap", "gap-2"]) {
    expect(html).toContain(entry);
  }
  expect(html).toContain('data-slot="badge"');
  expect(html).toContain('data-variant="brand-dark"');
  expect(html).toContain("--primitive-color-brand-700");
  expect(html).toContain("text-white");
  expect(html).toContain(`>${fixture.badgeLabel}<`);
});

test("forwards a caller badge variant", () => {
  const html = renderToStaticMarkup(
    <EventCard {...fixture} badgeVariant="secondary" />,
  );
  expect(html).toContain('data-variant="secondary"');
  expect(html).not.toContain('data-variant="brand-dark"');
});

test("renders detail rows as dl, dt, and dd without labels", () => {
  const html = renderToStaticMarkup(<EventCard {...fixture} />);
  expect(html).toContain("<dl");
  expect(html).not.toContain("<label");
  expect(html.match(/<dt /g)).toHaveLength(fixture.details.length);
  expect(html.match(/<dd /g)).toHaveLength(fixture.details.length);
  for (const detail of fixture.details) {
    expect(html).toContain(`>${detail.label}<`);
    expect(html).toContain(`>${detail.value}<`);
  }
  expect(html).toContain('data-slot="event-card-title-area"');
  for (const entry of [
    "grow",
    "justify-end",
    "pt-73",
    "sm:pt-77",
    "md:pt-73",
  ]) {
    expect(html).toContain(entry);
  }
  expect(html.match(/border-t border-border/g)).toHaveLength(
    fixture.details.length,
  );
  expect(html).toContain("border-border");
  expect(html).toContain("py-2.5");
  expect(html).toContain("text-muted-foreground");
  expect(html).toContain("uppercase");
  expect(html).toContain("text-right");
  expect(html).toContain("grow");
});

test("renders no heading unless the caller chooses a heading level", () => {
  const plain = renderToStaticMarkup(<EventCard {...fixture} />);
  expect(plain).not.toMatch(/<h[1-6]/);
  expect(plain).toContain('data-slot="event-card-title"');
  const h3 = renderToStaticMarkup(<EventCard {...fixture} headingLevel={3} />);
  expect(h3).toContain("<h3");
  expect(h3).toContain(`>${fixture.title}</h3>`);
});

test("adds target and safe rel only for external links", () => {
  const internal = renderToStaticMarkup(<EventCard {...fixture} />);
  expect(internal).not.toContain("target=");
  expect(internal).not.toContain("rel=");
  const external = renderToStaticMarkup(
    <EventCard {...fixture} href="https://cvent.me/example" external={true} />,
  );
  expect(external).toContain('target="_blank"');
  expect(external).toContain('rel="noopener noreferrer"');
});

test("clamps the title to two lines and lets long values wrap", () => {
  const longTitle =
    "Security Congress 2027 and the certification preparation track for chapter members";
  const longValue =
    "Room 4, North Convention Center, Avenida de la Constancia 12, Madrid";
  const html = renderToStaticMarkup(
    <EventCard
      {...fixture}
      title={longTitle}
      details={[{ label: "Event Location", value: longValue }]}
    />,
  );
  expect(html).toContain("line-clamp-2");
  expect(html).toContain(longTitle);
  expect(html).toContain(longValue);
  expect(html).toContain("break-words");
  expect(html).toContain("min-w-0");
  expect(html).toContain("max-w-full");
});

test("event card source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "EventCard.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Security Congress 2027|Event Location|Audience at the chapter congress)["']/,
    );
  }
});
