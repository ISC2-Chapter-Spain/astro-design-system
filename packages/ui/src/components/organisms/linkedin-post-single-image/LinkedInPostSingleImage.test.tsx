import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { LinkedInPostSingleImage } from "./LinkedInPostSingleImage";
import { linkedInPostSingleImageVariants } from "./types";

const imageSrc = "https://www.isc2chapter-spain.com/meetup.png";
const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

test("renders the square canvas with a single image and brand slots", () => {
  const html = renderToStaticMarkup(
    <LinkedInPostSingleImage
      id="post"
      homeHref="https://www.isc2chapter-spain.com"
      imageSrc={imageSrc}
      imageAlt="Chapter meetup in Madrid"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      title="Próximo encuentro"
      description="Únete al siguiente evento del capítulo en Madrid."
    />,
  );
  expect(html).toContain('data-slot="linked-in-post-single-image"');
  expect(html).toContain('data-slot="linked-in-post-shell"');
  expect(html).toContain('data-slot="linked-in-post-shell-media"');
  expect(html).toContain('data-slot="linked-in-post-shell-safe"');
  expect(html).toContain('id="post"');
  expect(html).toContain('href="https://www.isc2chapter-spain.com"');
  expect(html).toContain(`src="${imageSrc}"`);
  expect(html).toContain('alt="Chapter meetup in Madrid"');
  expect(html).toContain(`src="${logoSrc}"`);
  expect(html).toContain(`alt="${logoAlt}"`);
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
    <LinkedInPostSingleImage
      homeHref="https://www.isc2chapter-spain.com"
      imageSrc={imageSrc}
      imageAlt="Chapter meetup"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      title="Next meetup"
    />,
  );
  expect(html).toContain(">Next meetup<");
  expect(html).not.toContain("Únete");
  expect(html).not.toContain("Join the next");
});

test("variants keep the export frame width", () => {
  expect(linkedInPostSingleImageVariants()).toContain("w-full");
  expect(linkedInPostSingleImageVariants()).toContain("max-w-xl");
  expect(linkedInPostSingleImageVariants({ className: "ring-1" })).toContain(
    "ring-1",
  );
});

test("the organism keeps the post canvas without importing a template", () => {
  const source = readFileSync(
    "packages/ui/src/components/organisms/linkedin-post-single-image/LinkedInPostSingleImage.tsx",
    "utf8",
  );
  const types = readFileSync(
    "packages/ui/src/components/organisms/linkedin-post-single-image/types.ts",
    "utf8",
  );
  expect(source).not.toMatch(/templates\//);
  expect(source).not.toContain("LinkedInPostShell");
  expect(source).toContain('data-slot="linked-in-post-shell"');
  expect(source).toContain('data-slot="linked-in-post-shell-media"');
  expect(source).toContain('data-slot="linked-in-post-shell-safe"');
  expect(types).toContain("aspect-square");
});
