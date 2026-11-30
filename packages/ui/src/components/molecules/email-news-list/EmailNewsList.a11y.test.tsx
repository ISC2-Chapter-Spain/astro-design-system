import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { EmailNewsList } from "./EmailNewsList";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.querySelector<HTMLElement>(
    '[data-slot="email-news-list"]',
  );
  if (!element) {
    throw new Error("EmailNewsList did not render.");
  }
  return element;
}

test("named news links can receive focus and have no axe violations", async () => {
  const table = mount(
    <EmailNewsList
      title="Enlaces"
      items={[
        {
          label: "Próximo encuentro",
          href: "https://www.isc2chapter-spain.com/events",
        },
        {
          label: "Guía CISSP",
          href: "https://www.isc2chapter-spain.com/cissp",
        },
      ]}
    />,
  );
  expect(table.tagName).toBe("TABLE");
  expect(table.getAttribute("role")).toBe("presentation");
  expect(table.getAttribute("data-slot")).toBe("email-news-list");
  const links = table.querySelectorAll("a");
  expect(links.length).toBe(2);
  expect(links[0]?.textContent).toBe("Próximo encuentro");
  links[0]?.focus();
  expect(document.activeElement).toBe(links[0]);
  links[1]?.focus();
  expect(document.activeElement).toBe(links[1]);
  await expectNoA11yViolations(table.outerHTML);
});

test("a news item with no accessible name is reported", async () => {
  mount(
    <EmailNewsList
      items={[
        {
          label: "",
          href: "https://www.isc2chapter-spain.com/events",
        },
      ]}
    />,
  );
  const link = document.querySelector("a");
  expect(link?.textContent).toBe("");
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
