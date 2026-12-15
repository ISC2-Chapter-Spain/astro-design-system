import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { HomeBanner } from "./HomeBanner";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Home banner did not render.");
  }
  return element as HTMLElement;
}

const chapter = {
  id: "hero",
  eyebrow: "Cyber Resilience Starts Here",
  title: "Capítulo de España",
  description: "Formación y comunidad.",
  imageSrc: "https://placehold.org/900x1200/0a0a0a/ffffff?text=Hero",
  imageAlt: "Miembros del capítulo en un evento",
  actionLabel: "Ver eventos",
  secondaryLabel: "Contacto",
};

test("a named banner can receive focus and has no axe violations", async () => {
  const banner = mount(<HomeBanner {...chapter} />);
  expect(banner.tagName).toBe("SECTION");
  expect(banner.getAttribute("aria-labelledby")).toBe("hero");
  const title = banner.querySelector("h1");
  expect(title?.id).toBe("hero");
  expect(title?.textContent).toBe("Capítulo de España");
  const action = [...banner.querySelectorAll("button")].find((button) =>
    button.textContent?.includes("Ver eventos"),
  );
  action?.focus();
  expect(document.activeElement).toBe(action);
  await expectNoA11yViolations(banner.outerHTML);
});

test("keeps one h1 and renders the eyebrow as a paragraph", async () => {
  const banner = mount(<HomeBanner {...chapter} />);
  expect(banner.querySelectorAll("h1,h2,h3,h4,h5,h6")).toHaveLength(1);
  const eyebrow = banner.querySelector('[data-slot="home-banner-eyebrow"]');
  expect(eyebrow?.tagName).toBe("P");
  expect(eyebrow?.textContent).toBe("Cyber Resilience Starts Here");
  await expectNoA11yViolations(banner.outerHTML);
});

test("names the image from imageAlt", async () => {
  const banner = mount(<HomeBanner {...chapter} />);
  const image = banner.querySelector("img");
  expect(image?.getAttribute("alt")).toBe("Miembros del capítulo en un evento");
  await expectNoA11yViolations(banner.outerHTML);
});

test("a decorative image has no accessible name and no image-alt violation", async () => {
  const banner = mount(<HomeBanner {...chapter} imageAlt="" />);
  const image = banner.querySelector("img");
  expect(image?.getAttribute("alt")).toBe("");
  expect(image?.getAttribute("aria-label")).toBeNull();
  expect(image?.getAttribute("aria-labelledby")).toBeNull();
  await expectNoA11yViolations(banner.outerHTML);
  const violations = await axeViolations(banner.outerHTML);
  expect(violations.map((violation) => violation.id)).not.toContain(
    "image-alt",
  );
});

test("an action with no accessible name is reported", async () => {
  mount(<HomeBanner {...chapter} actionLabel="" secondaryLabel={undefined} />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("the actions report which control was pressed", () => {
  const onAction = vi.fn();
  const onSecondary = vi.fn();
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <HomeBanner {...chapter} onAction={onAction} onSecondary={onSecondary} />,
    );
  });
  const buttons = [...host.querySelectorAll("button")];
  const action = buttons.find((button) =>
    button.textContent?.includes("Ver eventos"),
  );
  const secondary = buttons.find((button) =>
    button.textContent?.includes("Contacto"),
  );
  flushSync(() => {
    action?.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  expect(onAction).toHaveBeenCalledOnce();
  flushSync(() => {
    secondary?.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  expect(onSecondary).toHaveBeenCalledOnce();
  root.unmount();
});
