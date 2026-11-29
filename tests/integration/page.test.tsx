import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition, pageCompositionIssues } from "./page";

test("a catalog page has one main", () => {
  const html = renderToStaticMarkup(
    <div>
      <main id="content" />
    </div>,
  );
  expectPageComposition(html);
});

test("a page with no main is reported", () => {
  const html = renderToStaticMarkup(<div />);
  expect(pageCompositionIssues(html)).toContain("main");
});
