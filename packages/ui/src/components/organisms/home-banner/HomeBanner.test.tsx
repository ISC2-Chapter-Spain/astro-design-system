import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { HomeBanner } from "./HomeBanner";

test("renders the banner image through Image and ships no raw image", () => {
  const html = renderToStaticMarkup(<HomeBanner {...chapter} />);
  const image =
    html.match(/<img(?=[^>]*data-slot="home-banner-image")[^>]*>/)?.[0] ?? "";
  for (const entry of [
    "block",
    "max-w-full",
    "absolute",
    "inset-0",
    "h-full",
    "w-full",
    "object-cover",
    'loading="lazy"',
    'decoding="async"',
  ]) {
    expect(image).toContain(entry);
  }
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(path.join(directory, "HomeBanner.tsx"), "utf8");
  expect(source).not.toContain("<img");
  expect(source).toContain('from "../../atoms/image"');
});

const placeholderImage =
  "https://placehold.org/900x1200/0a0a0a/ffffff?text=Hero";

const chapter = {
  id: "hero",
  eyebrow: "Cyber Resilience Starts Here",
  title: "Capítulo de España",
  description: "Formación y comunidad.",
  imageSrc: placeholderImage,
  imageAlt: "Miembros del capítulo en un evento",
  actionLabel: "Ver eventos",
  secondaryLabel: "Contacto",
} as const;

test("renders media, eyebrow, headline, description and actions in order", () => {
  const html = renderToStaticMarkup(<HomeBanner {...chapter} />);
  expect(html).toContain('data-slot="home-banner"');
  expect(html).toMatch(
    /<section(?=[^>]*aria-labelledby="hero")(?=[^>]*bg-muted)(?=[^>]*flex-col)(?=[^>]*sm:flex-row)(?=[^>]*sm:items-center)[^>]*>/,
  );
  const order = [
    "home-banner-media",
    "home-banner-eyebrow",
    "home-banner-title",
    "home-banner-description",
    "home-banner-actions",
  ].map((slot) => html.indexOf(slot));
  expect(order.every((index) => index >= 0)).toBe(true);
  expect(order).toEqual([...order].sort((left, right) => left - right));
  expect(html).toMatch(
    /<img(?=[^>]*data-slot="home-banner-image")(?=[^>]*src="https:\/\/placehold\.org\/900x1200\/0a0a0a\/ffffff\?text=Hero")(?=[^>]*alt="Miembros del capítulo en un evento")(?=[^>]*loading="lazy")(?=[^>]*decoding="async")(?=[^>]*object-cover)[^>]*>/,
  );
  expect(html).toMatch(
    /<p(?=[^>]*data-slot="home-banner-eyebrow")(?=[^>]*uppercase)[^>]*>Cyber Resilience Starts Here<\/p>/,
  );
  expect(html).toMatch(
    /<h1(?=[^>]*id="hero")(?=[^>]*line-clamp-2)(?=[^>]*break-words)(?=[^>]*sm:text-4xl)[^>]*>Capítulo de España<\/h1>/,
  );
  expect(html).toMatch(
    /<p(?=[^>]*data-slot="home-banner-description")(?=[^>]*line-clamp-4)[^>]*>Formación y comunidad\.<\/p>/,
  );
  expect(html).toContain("gap-6");
  expect(html).not.toContain("<h6");
  const banner = html.match(/<section[^>]*>/)?.[0] ?? "";
  expect(banner).not.toContain("style=");
  expect(html.match(/<button[^>]*>/g) ?? []).toHaveLength(2);
});

test("renders anchors when an action has a destination", () => {
  const html = renderToStaticMarkup(
    <HomeBanner
      {...chapter}
      actionHref="/certifications"
      secondaryHref="/training/enterprise-solutions"
    />,
  );
  expect(html.match(/<button/g)).toBeNull();
  expect(html).toMatch(
    /<a(?=[^>]*href="\/certifications")(?=[^>]*data-slot="button")(?=[^>]*bg-primary)[^>]*>Ver eventos<\/a>/,
  );
  expect(html).toMatch(
    /<a(?=[^>]*href="\/training\/enterprise-solutions")(?=[^>]*data-slot="button")(?=[^>]*border-border)[^>]*>Contacto<\/a>/,
  );
});

test("renders buttons when an action only has a callback", () => {
  const html = renderToStaticMarkup(<HomeBanner {...chapter} />);
  expect(html).toMatch(
    /<button(?=[^>]*type="button")(?=[^>]*bg-primary)[^>]*>Ver eventos<\/button>/,
  );
  expect(html).toMatch(
    /<button(?=[^>]*type="button")(?=[^>]*border-border)[^>]*>Contacto<\/button>/,
  );
  expect(html).not.toContain("<a ");
});

test("an empty alt renders the image as decorative with no accessible name", () => {
  const html = renderToStaticMarkup(<HomeBanner {...chapter} imageAlt="" />);
  const image = html.match(/<img[^>]*>/)?.[0] ?? "";
  expect(image).toContain('alt=""');
  expect(image).not.toContain("aria-label");
  expect(image).not.toContain("aria-labelledby");
  expect(image).not.toContain("title=");
});

test("omits the media column when the caller supplies no source", () => {
  const html = renderToStaticMarkup(
    <HomeBanner {...chapter} imageSrc={undefined} />,
  );
  expect(html).not.toContain("home-banner-media");
  expect(html).not.toContain("<img");
  expect(html).toContain("home-banner-content");
});

test("keeps the full long title and description in the markup", () => {
  const longTitle =
    "Build a cybersecurity career with the chapter that keeps learning together";
  const longDescription =
    "Employers trust ISC2 certifications because they prove the knowledge and hands-on judgment a security team needs.";
  const html = renderToStaticMarkup(
    <HomeBanner {...chapter} title={longTitle} description={longDescription} />,
  );
  expect(html).toContain(`>${longTitle}</h1>`);
  expect(html).toContain(`>${longDescription}</p>`);
  expect(html).toContain("line-clamp-2");
  expect(html).toContain("line-clamp-4");
});

test("omits the second action when it has no label", () => {
  const html = renderToStaticMarkup(
    <HomeBanner {...chapter} secondaryLabel={undefined} />,
  );
  expect(html.match(/<button/g)?.length).toBe(1);
  expect(html).not.toContain(">Contacto<");
});

test("renders the same banner in English", () => {
  const html = renderToStaticMarkup(
    <HomeBanner
      id="intro"
      eyebrow="Cyber Resilience Starts Here"
      title="Meet the chapter"
      description="Training and community."
      imageSrc={placeholderImage}
      imageAlt="Chapter members at an event"
      actionLabel="View events"
      secondaryLabel="Contact"
    />,
  );
  expect(html).toContain('aria-labelledby="intro"');
  expect(html).toContain(">Meet the chapter<");
  expect(html).toContain(">Training and community.<");
  expect(html).toContain(">View events<");
  expect(html).toContain(">Contact<");
  expect(html).not.toContain("Capítulo");
  expect(html).not.toContain("Formación");
  expect(html).not.toContain("Ver eventos");
  expect(html).not.toContain("Contacto");
});

test("home banner source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "HomeBanner.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Capítulo|Formación|Ver eventos|Contacto|Meet the chapter|Training|View events|Cyber Resilience)["']/,
    );
  }
});
