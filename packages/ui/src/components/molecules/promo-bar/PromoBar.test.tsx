import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { buttonVariants } from "../../atoms/button";
import { PromoBar } from "./PromoBar";
import { promoBarCtaVariants } from "./types";

const promoCard = {
  href: "/training/enterprise-solutions",
  title: "Strengthen Your Cybersecurity Team",
  description:
    "Unlock your team's potential by partnering with ISC2 for your team's certification training and ongoing professional development.",
  ctaLabel: "Learn More",
  imageSrc: "https://placehold.org/1440x290",
  imageAlt: "A mentor and a mentee using a tablet in an office",
} as const;

function openingTag(html: string, pattern: RegExp): string {
  const match = html.match(pattern);
  if (!match) {
    throw new Error(`Missing markup matching ${pattern}.`);
  }
  return match[0];
}

function classList(tag: string): string[] {
  const match = tag.match(/class="([^"]*)"/);
  return match?.[1]?.split(" ") ?? [];
}

test("renders one anchor with the scrim, image, text block and CTA in order", () => {
  const html = renderToStaticMarkup(<PromoBar {...promoCard} />);

  expect(html.match(/<a\b/g)).toHaveLength(1);
  expect(html.match(/<img\b/g)).toHaveLength(1);
  expect(html.match(/<h2\b/g)).toHaveLength(1);
  expect(html.match(/<p\b/g)).toHaveLength(1);
  expect(html).not.toMatch(/<label\b|<button\b/);
  expect(html).not.toContain("content-component");
  expect(html).not.toContain("style=");
  expect(html).not.toContain("data-nimg");

  const scrimIndex = html.indexOf('data-slot="promo-bar-scrim"');
  const imageIndex = html.indexOf('data-slot="promo-bar-image"');
  const contentIndex = html.indexOf('data-slot="promo-bar-content"');
  const ctaIndex = html.indexOf('data-slot="promo-bar-cta"');
  expect(scrimIndex).toBeGreaterThanOrEqual(0);
  expect(imageIndex).toBeGreaterThan(scrimIndex);
  expect(contentIndex).toBeGreaterThan(imageIndex);
  expect(ctaIndex).toBeGreaterThan(contentIndex);

  const anchor = openingTag(html, /<a\b[^>]*>/);
  for (const token of [
    'data-slot="promo-bar"',
    `href="${promoCard.href}"`,
    "relative",
    "flex",
    "aspect-square",
    "flex-col",
    "justify-end",
    "items-start",
    "px-6",
    "pb-6",
    "border",
    "border-border",
    "bg-muted",
    "text-white",
    "shadow-md",
    "sm:flex-row",
    "sm:items-center",
    "sm:aspect-auto",
    "sm:px-20",
    "sm:py-16",
    "lg:px-40",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-ring",
    "focus-visible:ring-offset-2",
  ]) {
    expect(anchor).toContain(token);
  }
  expect(anchor).not.toMatch(/\bh-\d/);

  const scrim = openingTag(
    html,
    /<span\b[^>]*data-slot="promo-bar-scrim"[^>]*>/,
  );
  for (const token of [
    'aria-hidden="true"',
    "absolute",
    "inset-0",
    "z-10",
    "bg-gradient-to-t",
    "from-foreground",
    "via-foreground/80",
    "to-foreground/60",
  ]) {
    expect(scrim).toContain(token);
  }

  const image = openingTag(html, /<img\b[^>]*>/);
  for (const token of [
    `src="${promoCard.imageSrc}"`,
    `alt="${promoCard.imageAlt}"`,
    'loading="lazy"',
    'decoding="async"',
    "absolute",
    "inset-0",
    "z-0",
    "h-full",
    "w-full",
    "object-cover",
  ]) {
    expect(image).toContain(token);
  }
  expect(image).not.toContain("fetchPriority");

  const heading = openingTag(html, /<h2\b[^>]*>/);
  expect(heading).toContain('data-slot="promo-bar-title"');
  expect(heading).toContain("line-clamp-3");
  expect(heading).toContain("text-2xl");
  expect(html).toContain(`>${promoCard.title}</h2>`);

  const description = openingTag(
    html,
    /<p\b[^>]*data-slot="promo-bar-description"[^>]*>/,
  );
  expect(description).toContain("mt-4");
  expect(description).toContain("line-clamp-[8]");
  expect(html).toContain(
    ">Unlock your team&#x27;s potential by partnering with ISC2 for your team&#x27;s certification training and ongoing professional development.</p>",
  );

  const cta = openingTag(html, /<span\b[^>]*data-slot="promo-bar-cta"[^>]*>/);
  for (const token of [
    'aria-hidden="true"',
    "z-10",
    "mt-10",
    "shrink-0",
    "rounded-full!",
    "border",
    "border-border",
    "bg-card!",
    "px-6!",
    "py-2",
    "h-auto!",
    "text-base!",
    "leading-none",
    "font-semibold!",
    "whitespace-nowrap",
    "text-foreground",
    "shadow-md",
    "sm:mt-0",
    "sm:ml-4",
    "lg:ml-10",
  ]) {
    expect(cta).toContain(token);
  }
  expect(classList(cta).every((token) => !token.startsWith("!"))).toBe(true);
  expect(html).toContain(`>${promoCard.ctaLabel}</span>`);
});

test("the card anchor and image come from the Link and Image atoms", () => {
  const html = renderToStaticMarkup(<PromoBar {...promoCard} />);

  const anchor = openingTag(html, /<a\b[^>]*>/);
  expect(anchor).toContain('data-slot="promo-bar"');
  for (const token of [
    "underline-offset-4",
    "transition-colors",
    "focus-visible:ring-2",
    "rounded-sm",
  ]) {
    expect(classList(anchor)).toContain(token);
  }
  expect(classList(anchor)).not.toContain("underline");

  const image = openingTag(html, /<img\b[^>]*>/);
  expect(image).toContain('data-slot="promo-bar-image"');
  expect(classList(image)).toContain("block");
  expect(classList(image)).toContain("max-w-full");
});

test("the CTA pill takes its classes from buttonVariants and keeps the published look", () => {
  const html = renderToStaticMarkup(<PromoBar {...promoCard} />);
  const cta = openingTag(html, /<span\b[^>]*data-slot="promo-bar-cta"[^>]*>/);

  expect(classList(cta).join(" ")).toBe(promoBarCtaVariants());
  expect(
    promoBarCtaVariants().startsWith(
      `${buttonVariants({ variant: "outline", size: "lg" })} `,
    ),
  ).toBe(true);
});

test("applies the same corner radius to the anchor, scrim and image at both breakpoints", () => {
  const html = renderToStaticMarkup(<PromoBar {...promoCard} />);
  const layers = [
    openingTag(html, /<a\b[^>]*>/),
    openingTag(html, /<span\b[^>]*data-slot="promo-bar-scrim"[^>]*>/),
    openingTag(html, /<img\b[^>]*>/),
  ];

  for (const layer of layers) {
    expect(layer).toContain("rounded-none");
    expect(layer).toContain("sm:rounded-lg");
  }
});

test("normal and hover states change shadow and scale over 500ms and respect reduced motion", () => {
  const html = renderToStaticMarkup(<PromoBar {...promoCard} />);
  const anchor = openingTag(html, /<a\b[^>]*>/);

  expect(anchor).toContain("transition-[transform,box-shadow]");
  expect(anchor).toContain("duration-500");
  expect(anchor).not.toContain("transition-all");
  expect(anchor).toContain("shadow-md");
  expect(anchor).toContain("hover:scale-102");
  expect(anchor).toContain("hover:shadow-lg");

  expect(anchor).toContain("motion-reduce:transition-none");
  expect(anchor).toContain("motion-reduce:hover:scale-100");
  expect(anchor).toContain("motion-reduce:hover:shadow-md");
});

test("the anchor keeps the card layout where the link base differs", () => {
  const html = renderToStaticMarkup(<PromoBar {...promoCard} />);
  const anchor = openingTag(html, /<a\b[^>]*>/);
  const tokens = classList(anchor);

  for (const token of [
    "flex!",
    "rounded-none!",
    "sm:rounded-lg!",
    "transition-[transform,box-shadow]!",
    "motion-reduce:transition-none!",
  ]) {
    expect(tokens).toContain(token);
  }
});

test("requires imageAlt and allows an empty string for a decorative image", () => {
  const decorative = renderToStaticMarkup(
    <PromoBar {...promoCard} imageAlt="" />,
  );
  const image = openingTag(decorative, /<img\b[^>]*>/);
  expect(image).toContain('alt=""');
  expect(image).not.toContain("aria-label");
  expect(image).not.toContain("aria-labelledby");
  expect(image).not.toContain("title=");
});

test("accepts an id and className and points aria-labelledby at the heading", () => {
  const html = renderToStaticMarkup(
    <PromoBar
      {...promoCard}
      id="training-promo"
      className="my-4"
      title="Capítulo de España"
      description="Formación y desarrollo profesional continuo."
      ctaLabel="Más información"
    />,
  );
  const anchor = openingTag(html, /<a\b[^>]*>/);
  const titleId = anchor.match(/aria-labelledby="([^"]+)"/)?.[1];
  expect(anchor).toContain('id="training-promo"');
  expect(anchor).toContain("my-4");
  expect(titleId).toBeTruthy();
  expect(html).toContain(`id="${titleId}"`);
  expect(html).toContain(">Capítulo de España</h2>");
  expect(html).toContain(">Formación y desarrollo profesional continuo.</p>");
  expect(html).toContain(">Más información</span>");
});

test("the type rejects notice-strip props removed by the card", () => {
  // @ts-expect-error The notice strip's message prop was removed.
  const invalid = <PromoBar {...promoCard} message="Registration is open." />;
  expect(renderToStaticMarkup(invalid)).not.toContain("Registration is open.");
});

test("promo bar source composes the atoms and ships no raw values or product copy", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "PromoBar.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(/transition-all|text-white-00|black-100/);
    expect(text, file).not.toMatch(
      /\b(label|message|linkLabel|actionLabel|onAction)\b/,
    );
    expect(text, file).not.toMatch(
      /Strengthen Your Cybersecurity Team|mentor|placehold\.org/,
    );
  }

  const source = readFileSync(path.join(directory, "PromoBar.tsx"), "utf8");
  expect(source).not.toMatch(/<a\b|<img\b/);
  expect(source).toContain('from "../../atoms/link"');
  expect(source).toContain('from "../../atoms/image"');
  expect(source).toContain("promoBarCtaVariants");
  expect(source).not.toContain("rounded-full");
});
