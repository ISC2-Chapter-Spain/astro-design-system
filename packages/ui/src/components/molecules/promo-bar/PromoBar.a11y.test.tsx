import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { PromoBar } from "./PromoBar";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.querySelector('[data-slot="promo-bar"]');
  if (!element) {
    throw new Error("Promo bar did not render.");
  }
  return element as HTMLElement;
}

const promoCard = {
  href: "/training/enterprise-solutions",
  title: "Strengthen Your Cybersecurity Team",
  description:
    "Unlock your team's potential by partnering with ISC2 for your team's certification training and ongoing professional development.",
  ctaLabel: "Learn More",
  imageSrc: "https://placehold.org/1440x290",
  imageAlt: "A mentor and a mentee using a tablet in an office",
} as const;

function toLuminance(hex: string): number {
  const channel = (offset: number): number => {
    const value = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function blend(foreground: string, background: string, alpha: number): string {
  const channel = (offset: number): string => {
    const front = parseInt(foreground.slice(offset, offset + 2), 16);
    const back = parseInt(background.slice(offset, offset + 2), 16);
    return Math.round(front * alpha + back * (1 - alpha))
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(1)}${channel(3)}${channel(5)}`;
}

function contrastRatio(a: string, b: string): number {
  const lighter = Math.max(toLuminance(a), toLuminance(b));
  const darker = Math.min(toLuminance(a), toLuminance(b));
  return (lighter + 0.05) / (darker + 0.05);
}

test("the card is one link named by its heading with a presentational CTA and no violations", async () => {
  const card = mount(<PromoBar {...promoCard} />);
  const anchor = card;
  const heading = card.querySelector("h2");
  const cta = card.querySelector('[data-slot="promo-bar-cta"]');

  expect(card.tagName).toBe("A");
  expect(document.body.querySelectorAll("a")).toHaveLength(1);
  expect(card.querySelector("label")).toBeNull();
  expect(card.querySelector("button")).toBeNull();
  expect(card.querySelector('[role="button"]')).toBeNull();
  expect(
    card.querySelectorAll("a a, a button, a input, a [tabindex]"),
  ).toHaveLength(0);
  expect(heading?.tagName).toBe("H2");
  expect(heading?.id).toBeTruthy();
  expect(anchor.getAttribute("aria-labelledby")).toBe(heading?.id);
  expect(card.querySelector("p")?.textContent).toBe(promoCard.description);
  expect(cta?.tagName).toBe("SPAN");
  expect(cta?.getAttribute("aria-hidden")).toBe("true");
  expect(cta?.getAttribute("role")).toBeNull();

  await expectNoA11yViolations(card.outerHTML);
});

test("focus reaches the only focusable element with a visible ring", () => {
  const card = mount(<PromoBar {...promoCard} />);
  expect(card.className).toContain("focus-visible:outline-none");
  expect(card.className).toContain("focus-visible:ring-2");
  expect(card.className).toContain("focus-visible:ring-ring");
  expect(card.className).toContain("focus-visible:ring-offset-2");
  card.focus();
  expect(document.activeElement).toBe(card);
});

test("white text clears the AA contrast threshold over the lightest scrim stop", () => {
  const html = renderToStaticMarkup(<PromoBar {...promoCard} />);
  const scrim = html.match(
    /<span\b[^>]*data-slot="promo-bar-scrim"[^>]*>/,
  )?.[0];
  expect(scrim).toContain("bg-gradient-to-t");
  expect(scrim).toContain("from-foreground");
  expect(scrim).toContain("via-foreground/80");
  expect(scrim).toContain("to-foreground/60");

  // Measured contrast note: the lightest stop is 60% foreground (#0a0a0a)
  // over a pure white photo, which composites to #6c6c6c. White on #6c6c6c is
  // 5.25:1, clearing 4.5:1 for the description and 3:1 for the large heading
  // at both the mobile and sm breakpoints.
  const lightestScrim = blend("#0a0a0a", "#ffffff", 0.6);
  const ratio = contrastRatio("#ffffff", lightestScrim);
  expect(ratio).toBeGreaterThanOrEqual(4.5);
  expect(ratio).toBeGreaterThanOrEqual(3);
});
