import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { EmailShareRow } from "./EmailShareRow";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.querySelector<HTMLElement>(
    '[data-slot="email-share-row"]',
  );
  if (!element) {
    throw new Error("EmailShareRow did not render.");
  }
  return element;
}

test("named share buttons can receive focus and have no axe violations", async () => {
  const table = mount(
    <EmailShareRow
      title="Compartir"
      items={[
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
        },
        {
          label: "X",
          href: "https://twitter.com/intent/tweet?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
        },
      ]}
    />,
  );
  expect(table.tagName).toBe("TABLE");
  expect(table.getAttribute("role")).toBe("presentation");
  expect(table.getAttribute("data-slot")).toBe("email-share-row");
  const links = table.querySelectorAll('[data-slot="email-button"] a');
  expect(links.length).toBe(2);
  expect(links[0]?.textContent).toBe("LinkedIn");
  links[0]?.focus();
  expect(document.activeElement).toBe(links[0]);
  links[1]?.focus();
  expect(document.activeElement).toBe(links[1]);
  await expectNoA11yViolations(table.outerHTML);
});

test("a share button with no accessible name is reported", async () => {
  mount(
    <EmailShareRow
      items={[
        {
          label: "",
          href: "https://www.isc2chapter-spain.com",
        },
      ]}
    />,
  );
  const link = document.querySelector('[data-slot="email-button"] a');
  expect(link?.textContent).toBe("");
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
