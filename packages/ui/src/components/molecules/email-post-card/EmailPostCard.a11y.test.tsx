import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { EmailPostCard } from "./EmailPostCard";

const imageSrc = "https://www.isc2chapter-spain.com/story.png";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.querySelector<HTMLElement>(
    '[data-slot="email-post-card"]',
  );
  if (!element) {
    throw new Error("EmailPostCard did not render.");
  }
  return element;
}

test("a named image link and CTA can receive focus and have no axe violations", async () => {
  const table = mount(
    <EmailPostCard
      imageSrc={imageSrc}
      imageAlt="Chapter meetup"
      title="Próximo encuentro"
      excerpt="Únete al siguiente evento del capítulo en Madrid."
      href="https://www.isc2chapter-spain.com/events"
      ctaLabel="Leer más"
    />,
  );
  expect(table.tagName).toBe("TABLE");
  expect(table.getAttribute("role")).toBe("presentation");
  expect(table.getAttribute("data-slot")).toBe("email-post-card");
  const image = table.querySelector("img");
  expect(image?.getAttribute("alt")).toBe("Chapter meetup");
  const imageLink = image?.closest("a");
  const cta = table.querySelector('[data-slot="email-button"] a');
  expect(imageLink?.getAttribute("href")).toBe(
    "https://www.isc2chapter-spain.com/events",
  );
  expect(cta?.textContent).toBe("Leer más");
  imageLink?.focus();
  expect(document.activeElement).toBe(imageLink);
  cta?.focus();
  expect(document.activeElement).toBe(cta);
  await expectNoA11yViolations(table.outerHTML);
});

test("an image with no accessible name is reported", async () => {
  mount(
    <EmailPostCard
      imageSrc={imageSrc}
      imageAlt=""
      title="Next meetup"
      excerpt="Join the next chapter event in Madrid."
      href="https://www.isc2chapter-spain.com/events"
      ctaLabel="Read more"
    />,
  );
  const image = document.querySelector("img");
  expect(image?.getAttribute("alt")).toBe("");
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
