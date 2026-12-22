import axe from "axe-core";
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

/** Accessible name computed from the element content, the way a browser does. */
function accessibleName(card: HTMLElement): string {
  axe.setup(document.body);
  const name = axe.commons.text.accessibleText(card) ?? "";
  axe.teardown();
  return name.replace(/\s+/g, " ").trim();
}

/** Text a sighted reader sees, in reading order, without hidden nodes. */
function visibleText(card: HTMLElement): string {
  const parts: string[] = [];
  const walk = (element: Element) => {
    if (element.getAttribute("aria-hidden") === "true") return;
    if (element.tagName === "IMG") return;
    const children = [...element.children].filter(
      (child) =>
        child.getAttribute("aria-hidden") !== "true" && child.tagName !== "IMG",
    );
    if (children.length === 0) {
      const text = (element.textContent ?? "").replace(/\s+/g, " ").trim();
      if (text) parts.push(text);
      return;
    }
    children.forEach(walk);
  };
  walk(card);
  return parts.join(" ");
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
  expect(card.getAttribute("aria-labelledby")).toBeNull();
  expect(card.querySelector("[id]")).toBeNull();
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

test("the accessible name is the date, the category, and the title without the bullet or the image alt", () => {
  const card = mount(<InsightCard {...insight} category="Article" />);
  const bullet = card.querySelector('[data-slot="insight-card-bullet"]');
  expect(bullet?.getAttribute("aria-hidden")).toBe("true");
  const name = accessibleName(card);
  expect(name).toBe(`${insight.date} Article ${insight.title}`);
  expect(name).not.toContain("•");
  expect(name).not.toContain(insight.imageAlt);
});

test("the accessible name contains the visible text in the order the card shows it", () => {
  const card = mount(<InsightCard {...insight} category="Article" />);
  const name = accessibleName(card);
  const visible = visibleText(card);
  expect(visible).toBe(`${insight.date} Article ${insight.title}`);
  expect(name).toContain(visible);
  expect(name.indexOf(insight.date)).toBeLessThan(name.indexOf("Article"));
  expect(name.indexOf("Article")).toBeLessThan(name.indexOf(insight.title));
});

test("a decorative image keeps the same accessible name", async () => {
  const card = mount(<InsightCard {...insight} imageAlt="" />);
  expect(card.querySelector("img")?.getAttribute("alt")).toBe("");
  expect(accessibleName(card)).toBe(`${insight.date} ${insight.title}`);
  await expectNoA11yViolations(card.outerHTML);
});

test("a clamped long title stays in the accessible name in full", () => {
  const longTitle =
    "What changes in the certification exam and how the chapter helps you prepare this year";
  const card = mount(<InsightCard {...insight} title={longTitle} />);
  expect(
    card.querySelector('[data-slot="insight-card-title"]')?.className,
  ).toContain("line-clamp-2");
  const name = accessibleName(card);
  expect(name).toContain(longTitle);
  expect(name.endsWith(longTitle)).toBe(true);
});
