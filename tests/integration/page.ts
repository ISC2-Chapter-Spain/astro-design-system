import { expect } from "vitest";

/**
 * A page composition under the catalog has one main.
 * A component fragment is not a page, so this check stays out of the unit suite.
 */
export function pageCompositionIssues(html: string): string[] {
  document.body.innerHTML = html;
  const mains = document.body.querySelectorAll("main");
  document.body.innerHTML = "";
  return mains.length === 1 ? [] : ["main"];
}

export function expectPageComposition(html: string): void {
  const issues = pageCompositionIssues(html);
  expect(issues).toEqual([]);
}
