import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { InsightCard } from "./InsightCard";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Insight card did not render.");
  }
  return element as HTMLElement;
}

function labelledText(card: HTMLElement): string {
  const ids = (card.getAttribute("aria-labelledby") ?? "").split(/\s+/);
  return ids
    .map((id) => document.getElementById(id)?.textContent ?? "")
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

const insight = {
  href: "/insights/2026/12/encuentro-madrid",
  title: "Annual chapter meeting in Madrid",
  imageSrc: "/images/encuentro.png",
  imageAlt: "Meeting room in Madrid",
  date: "December 4, 2026",
  dateTime: "2026-12-04",
};

test("a card has no heading, one focusable anchor, and a clean axe run", async () => {
  const card = mount(<InsightCard {...insight} category="Article" />);
  expect(card.tagName).toBe("A");
  expect(card.querySelectorAll("h1,h2,h3,h4,h5,h6")).toHaveLength(0);
  expect(card.querySelectorAll("a,button,input,select,textarea")).toHaveLength(
    0,
  );
  expect(card.querySelector("time")?.getAttribute("datetime")).toBe(
    insight.dateTime,
  );
  card.focus();
  expect(document.activeElement).toBe(card);
  await expectNoA11yViolations(card.outerHTML);
});

test("the accessible name is the title, the date, and the category without the bullet", () => {
  const card = mount(<InsightCard {...insight} category="Article" />);
  const bullet = card.querySelector('[data-slot="insight-card-bullet"]');
  expect(bullet?.getAttribute("aria-hidden")).toBe("true");
  const name = labelledText(card);
  expect(name).toBe(`${insight.title} ${insight.date} Article`);
  expect(name).not.toContain("•");
  expect(name).not.toContain(insight.imageAlt);
});

test("a decorative image keeps the same accessible name", async () => {
  const card = mount(<InsightCard {...insight} imageAlt="" />);
  expect(card.querySelector("img")?.getAttribute("alt")).toBe("");
  expect(labelledText(card)).toBe(`${insight.title} ${insight.date}`);
  await expectNoA11yViolations(card.outerHTML);
});

test("a clamped long title stays in the accessible name in full", () => {
  const longTitle =
    "What changes in the certification exam and how the chapter helps you prepare this year";
  const card = mount(<InsightCard {...insight} title={longTitle} />);
  expect(
    card.querySelector('[data-slot="insight-card-title"]')?.className,
  ).toContain("line-clamp-2");
  expect(labelledText(card)).toContain(longTitle);
});
