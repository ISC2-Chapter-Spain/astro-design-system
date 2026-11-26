import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { axeViolations, expectNoA11yViolations } from "./axe";

test("a named button has no accessibility violations", async () => {
  const html = renderToStaticMarkup(<button type="button">Save</button>);
  await expectNoA11yViolations(html);
});

test("a button with no accessible name is reported", async () => {
  const html = renderToStaticMarkup(<button type="button" />);
  const violations = await axeViolations(html);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});
