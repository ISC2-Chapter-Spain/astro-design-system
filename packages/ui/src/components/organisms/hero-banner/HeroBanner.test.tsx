import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { HeroBanner } from "./HeroBanner";

const placeholderImage =
  "https://placehold.org/700x700/0a0a0a/ffffff?text=Hero";

const masthead = {
  id: "exam-hero",
  title: "Register for Your Certification Exam",
  imageSrc: placeholderImage,
  imageAlt: "Three happy guys looking at a monitor",
} as const;

test("renders the title before the image in a bottom-aligned row from md", () => {
  const html = renderToStaticMarkup(<HeroBanner {...masthead} />);
  expect(html).toContain('data-slot="hero-banner"');
  expect(html).toMatch(
    /<section(?=[^>]*aria-labelledby="exam-hero")(?=[^>]*bg-muted)(?=[^>]*text-foreground)(?=[^>]*md:flex)(?=[^>]*md:items-end)[^>]*>/,
  );
  const contentIndex = html.indexOf('data-slot="hero-banner-content"');
  const mediaIndex = html.indexOf('data-slot="hero-banner-media"');
  expect(contentIndex).toBeGreaterThanOrEqual(0);
  expect(mediaIndex).toBeGreaterThan(contentIndex);
  expect(html).toMatch(
    /<div(?=[^>]*data-slot="hero-banner-content")(?=[^>]*min-w-0)(?=[^>]*px-4)(?=[^>]*pt-8)(?=[^>]*pb-14)(?=[^>]*md:flex-1)(?=[^>]*md:pt-0)(?=[^>]*md:pr-24)(?=[^>]*md:pb-20)(?=[^>]*md:pl-16)[^>]*>/,
  );
  expect(html).toMatch(
    /<h1(?=[^>]*id="exam-hero")(?=[^>]*data-slot="hero-banner-title")(?=[^>]*mt-1)(?=[^>]*text-3xl)(?=[^>]*break-words)(?=[^>]*md:text-4xl)[^>]*>Register for Your Certification Exam<\/h1>/,
  );
  expect(html).toMatch(
    /<div(?=[^>]*data-slot="hero-banner-media")(?=[^>]*relative)(?=[^>]*aspect-4\/3)(?=[^>]*w-full)(?=[^>]*md:aspect-square)(?=[^>]*md:w-148)[^>]*>/,
  );
  expect(html).toMatch(
    /<img(?=[^>]*data-slot="hero-banner-image")(?=[^>]*src="https:\/\/placehold\.org\/700x700\/0a0a0a\/ffffff\?text=Hero")(?=[^>]*alt="Three happy guys looking at a monitor")(?=[^>]*fetchPriority="high")(?=[^>]*decoding="async")(?=[^>]*absolute)(?=[^>]*inset-0)(?=[^>]*h-full)(?=[^>]*w-full)(?=[^>]*object-cover)[^>]*>/,
  );
  expect(html).toContain('loading="eager"');
});

test("renders the hero image through Image and ships no raw image", () => {
  const html = renderToStaticMarkup(<HeroBanner {...masthead} />);
  const image =
    html.match(/<img(?=[^>]*data-slot="hero-banner-image")[^>]*>/)?.[0] ?? "";
  for (const entry of [
    "block",
    "max-w-full",
    "absolute",
    "inset-0",
    "h-full",
    "w-full",
    "object-cover",
    'loading="eager"',
    'decoding="async"',
  ]) {
    expect(image).toContain(entry);
  }
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(path.join(directory, "HeroBanner.tsx"), "utf8");
  expect(source).not.toContain("<img");
  expect(source).not.toContain("<a");
  expect(source).toContain('from "../../atoms/image"');
});

test("an empty alt marks the image as decorative with no accessible name", () => {
  const html = renderToStaticMarkup(<HeroBanner {...masthead} imageAlt="" />);
  const image = html.match(/<img[^>]*>/)?.[0] ?? "";
  expect(image).toContain('alt=""');
  expect(image).not.toContain("aria-label");
  expect(image).not.toContain("aria-labelledby");
  expect(image).not.toContain("title=");
});

test("keeps a long unbreakable title in the heading and wraps it", () => {
  const longTitle =
    "CybersecurityCertificationPreparationAndExamRegistrationForChapterMembersAcrossSpain";
  const html = renderToStaticMarkup(
    <HeroBanner {...masthead} title={longTitle} />,
  );
  expect(html).toContain(`>${longTitle}</h1>`);
  const heading = html.match(/<h1[^>]*>/)?.[0] ?? "";
  expect(heading).toContain("break-words");
  expect(heading).not.toContain("whitespace-nowrap");
  expect(heading).not.toContain("truncate");
});

test("generates a title id when none is supplied and accepts a className", () => {
  const html = renderToStaticMarkup(
    <HeroBanner
      title="Capítulo de España"
      imageSrc={placeholderImage}
      imageAlt="Miembros del capítulo"
      className="mt-6"
    />,
  );
  const section = html.match(/<section[^>]*>/)?.[0] ?? "";
  const titleId = section.match(/aria-labelledby="([^"]+)"/)?.[1];
  expect(titleId).toBeTruthy();
  expect(html).toContain(`id="${titleId}"`);
  expect(section).toContain("mt-6");
  expect(html).toContain(">Capítulo de España</h1>");
});

test("renders only the title and image with no actions or supporting copy", () => {
  const html = renderToStaticMarkup(<HeroBanner {...masthead} />);
  expect(html.match(/<h1/g)).toHaveLength(1);
  expect(html).not.toMatch(/<p|<button|<a\b/);
  expect(html).not.toContain("style=");
});

test("hero banner source does not ship product copy, removed fields or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "HeroBanner.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /\b(eyebrow|description|actionLabel|onAction|secondaryLabel|onSecondary)\b/,
    );
    expect(text, file).not.toMatch(
      /Register for Your Certification Exam|Three happy guys|Capítulo|Miembros|placehold\.org/,
    );
  }
});

test("the type rejects home-hero fields that no longer belong to the masthead", () => {
  // @ts-expect-error Supporting copy is not part of HeroBannerProps.
  const invalid = <HeroBanner {...masthead} description="Supporting copy" />;
  expect(renderToStaticMarkup(invalid)).toContain(
    ">Register for Your Certification Exam<",
  );
});
