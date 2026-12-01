import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { LinkedInPostCarouselSlide } from "./LinkedInPostCarouselSlide";
import { linkedInPostCarouselSlideVariants } from "./types";

const imageSrc = "https://www.isc2chapter-spain.com/slide.png";
const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

test("composes LinkedInPostShell as one carousel slide with brand slots", () => {
  const html = renderToStaticMarkup(
    <LinkedInPostCarouselSlide
      id="slide"
      homeHref="https://www.isc2chapter-spain.com"
      imageSrc={imageSrc}
      imageAlt="Chapter meetup slide"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      slideLabel="1 / 3"
      title="Próximo encuentro"
      description="Únete al siguiente evento del capítulo en Madrid."
    />,
  );
  expect(html).toContain('data-slot="linked-in-post-carousel-slide"');
  expect(html).toContain('data-slot="linked-in-post-shell"');
  expect(html).toContain('data-slot="linked-in-post-shell-media"');
  expect(html).toContain('data-slot="linked-in-post-shell-safe"');
  expect(html).toContain('id="slide"');
  expect(html).toContain('href="https://www.isc2chapter-spain.com"');
  expect(html).toContain(`src="${imageSrc}"`);
  expect(html).toContain('alt="Chapter meetup slide"');
  expect(html).toContain(`src="${logoSrc}"`);
  expect(html).toContain(`alt="${logoAlt}"`);
  expect(html).toContain(">1 / 3<");
  expect(html).toContain(">Próximo encuentro<");
  expect(html).toContain(">Únete al siguiente evento del capítulo en Madrid.<");
  expect(html).toContain("aspect-square");
  expect(html).toContain("bg-background");
  expect(html).toContain("text-foreground");
  expect(html).toContain("p-6");
  expect(html).not.toContain("oauth");
  expect(html).not.toContain("api.linkedin.com");
  expect(html).not.toContain("access_token");
});

test("omits the description when it is absent", () => {
  const html = renderToStaticMarkup(
    <LinkedInPostCarouselSlide
      homeHref="https://www.isc2chapter-spain.com"
      imageSrc={imageSrc}
      imageAlt="Chapter meetup slide"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      slideLabel="2 / 3"
      title="Next meetup"
    />,
  );
  expect(html).toContain(">2 / 3<");
  expect(html).toContain(">Next meetup<");
  expect(html).not.toContain("Únete");
  expect(html).not.toContain("Join the next");
});

test("variants keep the export frame width", () => {
  expect(linkedInPostCarouselSlideVariants()).toContain("w-full");
  expect(linkedInPostCarouselSlideVariants()).toContain("max-w-xl");
  expect(linkedInPostCarouselSlideVariants({ className: "ring-1" })).toContain(
    "ring-1",
  );
});
