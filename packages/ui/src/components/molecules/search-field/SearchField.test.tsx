import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SearchField } from "./SearchField";

test("composes a labeled search input and a submit button", () => {
  const html = renderToStaticMarkup(
    <SearchField
      id="chapter-search"
      label="Buscar"
      placeholder="Eventos"
      submitLabel="Buscar"
      defaultValue="Madrid"
    />,
  );
  expect(html).toContain('role="search"');
  expect(html).toContain('data-slot="search-field"');
  expect(html).toContain('for="chapter-search"');
  expect(html).toContain(">Buscar<");
  expect(html).toContain('id="chapter-search"');
  expect(html).toContain('type="search"');
  expect(html).toContain('name="q"');
  expect(html).toContain('placeholder="Eventos"');
  expect(html).toContain('value="Madrid"');
  expect(html).toContain('type="submit"');
  expect(html).toContain("flex-col");
  expect(html).toContain("flex-row");
  expect(html).toContain("gap-2");
  expect(html).toContain("flex-1");
  expect(html).not.toContain("style=");
});

test("uses the caller copy for English", () => {
  const html = renderToStaticMarkup(
    <SearchField
      id="chapter-search"
      name="query"
      label="Search"
      placeholder="Events"
      submitLabel="Search"
    />,
  );
  expect(html).toContain(">Search<");
  expect(html).toContain('placeholder="Events"');
  expect(html).toContain('name="query"');
  expect(html).not.toContain("Buscar");
});

test("disables the input and the button together", () => {
  const html = renderToStaticMarkup(
    <SearchField
      id="chapter-search"
      label="Search"
      submitLabel="Search"
      disabled
    />,
  );
  expect(html).toMatch(/<input[^>]*disabled/);
  expect(html).toMatch(/<button[^>]*disabled/);
});

test("submit reports the query", () => {
  const queries: string[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <SearchField
        id="chapter-search"
        label="Search"
        submitLabel="Search"
        onSearch={(query) => {
          queries.push(query);
        }}
      />,
    );
  });
  const input = host.querySelector("input");
  const form = host.querySelector("form");
  if (!input || !form) {
    throw new Error("Search field did not render.");
  }
  input.value = "Madrid";
  flushSync(() => {
    form.requestSubmit();
  });
  expect(queries).toEqual(["Madrid"]);
});

test("search field source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "SearchField.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(/["'](Buscar|Search|Eventos|Events)["']/);
  }
});
