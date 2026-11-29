import axe from "axe-core";
import { expect } from "vitest";

/**
 * Page-level rules stay off. A component fragment is not a document.
 * `color-contrast` stays off because jsdom does not compute token colors.
 */
const componentRules: axe.RunOptions["rules"] = {
  region: { enabled: false },
  "landmark-one-main": { enabled: false },
  "page-has-heading-one": { enabled: false },
  "color-contrast": { enabled: false },
};

export async function axeViolations(html: string): Promise<axe.Result[]> {
  document.body.innerHTML = html;
  const results = await axe.run(document.body, { rules: componentRules });
  document.body.innerHTML = "";
  return results.violations;
}

export function formatAxeViolations(violations: axe.Result[]): string {
  return violations
    .map((violation) => {
      const nodes = violation.nodes.map((node) => node.html).join(", ");
      return `${violation.id}: ${violation.help} (${nodes})`;
    })
    .join("\n");
}

export async function expectNoA11yViolations(html: string): Promise<void> {
  const violations = await axeViolations(html);
  expect(violations, formatAxeViolations(violations)).toEqual([]);
}

/**
 * A catalog page is a document, so landmark and heading rules stay on.
 * `color-contrast` stays off because jsdom does not compute token colors.
 */
const pageRules: axe.RunOptions["rules"] = {
  "color-contrast": { enabled: false },
};

export async function expectNoPageA11yViolations(html: string): Promise<void> {
  document.body.innerHTML = html;
  const results = await axe.run(document, { rules: pageRules });
  document.body.innerHTML = "";
  expect(results.violations, formatAxeViolations(results.violations)).toEqual(
    [],
  );
}
