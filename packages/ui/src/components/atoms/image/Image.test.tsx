import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Image } from "./Image";
import { imageVariants } from "./types";

test("a plain image renders one img element with the lazy defaults", () => {
  const html = renderToStaticMarkup(<Image src="/photo.jpg" alt="A photo" />);

  expect(html.startsWith("<img")).toBe(true);
  expect(html.endsWith("/>")).toBe(true);
  expect(html).toContain('data-slot="image"');
  expect(html).toContain('src="/photo.jpg"');
  expect(html).toContain('alt="A photo"');
  expect(html).toContain('loading="lazy"');
  expect(html).toContain('decoding="async"');
  expect(html).not.toContain("style=");
  expect(html).not.toContain("<div");
  expect(html).not.toContain("<span");
});

test("loading and decoding can be overridden for an above-the-fold hero", () => {
  const html = renderToStaticMarkup(
    <Image src="/hero.jpg" alt="Hero" loading="eager" decoding="sync" />,
  );

  expect(html).toContain('loading="eager"');
  expect(html).toContain('decoding="sync"');
  expect(html).not.toContain('loading="lazy"');
  expect(html).not.toContain('decoding="async"');
});

test("an empty alt renders the decorative form", () => {
  const html = renderToStaticMarkup(<Image src="/ornament.png" alt="" />);

  expect(html).toContain('alt=""');
  expect(html).toContain('data-slot="image"');
});

test("className is forwarded untouched beside the base classes", () => {
  const html = renderToStaticMarkup(
    <Image
      src="/card.jpg"
      alt="Card art"
      className="h-full w-full object-cover"
    />,
  );

  expect(html).toContain('class="block max-w-full h-full w-full object-cover"');
  expect(imageVariants({ className: "h-full" })).toBe(
    "block max-w-full h-full",
  );
  expect(imageVariants({})).toBe("block max-w-full");
});

test("width and height travel only when the caller passes them", () => {
  const bare = renderToStaticMarkup(<Image src="/a.jpg" alt="A" />);
  const sized = renderToStaticMarkup(
    <Image src="/a.jpg" alt="A" width={640} height={360} />,
  );

  expect(bare).not.toContain("width=");
  expect(bare).not.toContain("height=");
  expect(sized).toContain('width="640"');
  expect(sized).toContain('height="360"');
});

test("a caller data-slot replaces the default so a composed card keeps its own slot", () => {
  const html = renderToStaticMarkup(
    <Image src="/photo.jpg" alt="A photo" data-slot="promo-bar-image" />,
  );
  expect(html).toContain('data-slot="promo-bar-image"');
  expect(html).not.toContain('data-slot="image"');
});

test("the type requires src and alt and refuses style", () => {
  // @ts-expect-error src is required.
  const missingSrc = <Image alt="A photo" />;
  // @ts-expect-error alt is required.
  const missingAlt = <Image src="/photo.jpg" />;
  // @ts-expect-error style is never accepted.
  const styled = <Image src="/photo.jpg" alt="A photo" style={{ width: 40 }} />;

  expect(renderToStaticMarkup(missingSrc)).toContain('data-slot="image"');
  expect(renderToStaticMarkup(missingAlt)).toContain('data-slot="image"');
  expect(styled).toBeTruthy();
});
