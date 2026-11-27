import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { ContentCard } from "./ContentCard";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Content card did not render.");
  }
  return element as HTMLElement;
}

const event = {
  badge: "Event",
  title: "Chapter meeting in Madrid",
  text: "The chapter meets in Madrid.",
  href: "/events/madrid",
  linkLabel: "View the event",
};

test("a titled card can focus its link and has no axe violations", async () => {
  const card = mount(<ContentCard {...event} />);
  const heading = card.querySelector("h2");
  const link = card.querySelector("a");
  const badge = card.querySelector("[data-slot='badge']");
  expect(card.tagName).toBe("ARTICLE");
  expect(heading?.textContent).toBe(event.title);
  expect(link?.textContent).toBe(event.linkLabel);
  expect(link?.getAttribute("href")).toBe(event.href);
  expect(link?.className).toContain("focus-visible:ring-ring");
  expect(badge?.tagName).toBe("SPAN");
  link?.focus();
  expect(document.activeElement).toBe(link);
  await expectNoA11yViolations(card.outerHTML);
});

test("a link with no name is reported", async () => {
  mount(<ContentCard {...event} linkLabel="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
