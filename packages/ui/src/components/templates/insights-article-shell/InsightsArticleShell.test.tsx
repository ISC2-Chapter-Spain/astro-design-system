import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { InsightsArticleShell } from "./InsightsArticleShell";

test("renders the cover through Image and ships no raw image", () => {
  const html = renderToStaticMarkup(
    <InsightsArticleShell
      id="article"
      title="Título"
      cover={{
        src: "https://placehold.org/1200x630/0a0a0a/ffffff?text=Cover",
        alt: "Portada del artículo",
      }}
    />,
  );
  const image = html.match(/<img[^>]*>/)?.[0] ?? "";
  expect(image).toContain('data-slot="image"');
  expect(image).toContain('loading="lazy"');
  expect(image).toContain('decoding="async"');
  expect(image).toContain('alt="Portada del artículo"');
  const tokens = (image.match(/class="([^"]*)"/)?.[1] ?? "").split(" ");
  for (const token of [
    "block",
    "max-w-full",
    "inline",
    "h-auto",
    "w-full",
    "object-cover",
  ]) {
    expect(tokens, token).toContain(token);
  }
  expect(html).toContain(
    '<figure data-slot="insights-article-shell-cover" class="overflow-hidden rounded-sm">',
  );
});

test("the article shell source imports the image atom and ships no raw img", () => {
  const source = readFileSync(
    path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      "InsightsArticleShell.tsx",
    ),
    "utf8",
  );
  expect(source).toContain('from "../../atoms/image"');
  expect(source).not.toMatch(/<img[\s>]/);
});
