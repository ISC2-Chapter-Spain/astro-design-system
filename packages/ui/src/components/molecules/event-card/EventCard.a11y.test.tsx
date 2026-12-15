import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { EventCard } from "./EventCard";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Event card did not render.");
  }
  return element as HTMLElement;
}

function channel(pair: string): number {
  const value = Number.parseInt(pair, 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  return (
    0.2126 * channel(hex.slice(1, 3)) +
    0.7152 * channel(hex.slice(3, 5)) +
    0.0722 * channel(hex.slice(5, 7))
  );
}

function contrast(first: string, second: string): number {
  const lighter = Math.max(luminance(first), luminance(second));
  const darker = Math.min(luminance(first), luminance(second));
  return (lighter + 0.05) / (darker + 0.05);
}

const event = {
  href: "/events/security-congress-2027",
  title: "Security Congress 2027",
  imageSrc: "/images/security-congress.png",
  imageAlt: "Audience at the chapter congress",
  badgeLabel: "Event",
  details: [
    { label: "Event Location", value: "TBD" },
    { label: "Date", value: "October 11 - 13, 2027" },
  ],
};

test("a card is one focusable anchor with a definition list and a clean axe run", async () => {
  const card = mount(<EventCard {...event} />);
  expect(card.tagName).toBe("A");
  expect(card.querySelectorAll("a,button,input,select,textarea")).toHaveLength(
    0,
  );
  expect(card.querySelectorAll("h1,h2,h3,h4,h5,h6")).toHaveLength(0);
  expect(card.querySelector("dl")?.querySelectorAll("dt")).toHaveLength(2);
  expect(card.querySelector("dl")?.querySelectorAll("dd")).toHaveLength(2);
  expect(card.querySelectorAll("label")).toHaveLength(0);
  expect(card.className).toContain("focus-visible:ring-2");
  expect(card.className).toContain("focus-visible:ring-ring");
  card.focus();
  expect(document.activeElement).toBe(card);
  await expectNoA11yViolations(card.outerHTML);
});

test("the default badge clears AA on white through the dark brand step", async () => {
  const card = mount(<EventCard {...event} />);
  const badge = card.querySelector('[data-slot="badge"]');
  expect(badge?.getAttribute("data-variant")).toBe("brand-dark");
  expect(badge?.className).toContain("--primitive-color-brand-700");
  // White on brand-700 #135d1c measures about 8.04:1 with WCAG relative luminance
  // (the issue quotes 7.94:1); white on brand-500 #3f8e44 is 4.07:1 and fails.
  expect(contrast("#ffffff", "#135d1c")).toBeGreaterThanOrEqual(4.5);
  expect(contrast("#ffffff", "#135d1c")).toBeGreaterThan(7.9);
  expect(contrast("#ffffff", "#3f8e44")).toBeLessThan(4.5);
  await expectNoA11yViolations(card.outerHTML);
});

test("a caller heading level keeps the card outline valid", async () => {
  const card = mount(<EventCard {...event} headingLevel={3} />);
  expect(card.querySelector("h3")?.textContent).toBe(event.title);
  await expectNoA11yViolations(card.outerHTML);
});

test("an external card opens safely and a decorative image stays alt empty", async () => {
  const card = mount(
    <EventCard
      {...event}
      href="https://cvent.me/example"
      external={true}
      imageAlt=""
    />,
  );
  expect(card.getAttribute("target")).toBe("_blank");
  expect(card.getAttribute("rel")).toBe("noopener noreferrer");
  expect(card.querySelector("img")?.getAttribute("alt")).toBe("");
  await expectNoA11yViolations(card.outerHTML);
});
