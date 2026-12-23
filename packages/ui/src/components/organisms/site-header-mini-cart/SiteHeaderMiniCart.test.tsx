// @vitest-environment jsdom
import { useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { SiteHeaderMiniCart } from "./SiteHeaderMiniCart";
import type { SiteHeaderMiniCartItem, SiteHeaderMiniCartProps } from "./types";

const items: SiteHeaderMiniCartItem[] = [
  {
    id: "cc",
    href: "/courses/cc",
    name: "CC training kit",
    price: "$ 249.00",
    image: {
      src: "https://placehold.org/160x160",
      alt: "CC training kit",
    },
  },
  {
    id: "cissp",
    href: "/courses/cissp",
    name: "CISSP bundle",
    price: "$ 399.00",
    image: {
      src: "https://placehold.org/160x160",
      alt: "CISSP bundle",
    },
  },
];

const baseProps: SiteHeaderMiniCartProps = {
  count: 2,
  items,
  subtotal: "$ 648.00",
  taxes: "$ 0.00",
  total: "$ 648.00",
  onRemoveItem: () => {},
  checkout: { href: "/cart" },
};

function mount(node: React.ReactNode) {
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return {
    host,
    rerender(next: React.ReactNode) {
      flushSync(() => {
        root.render(next);
      });
    },
  };
}

function renderMarkup(node: React.ReactNode): HTMLElement {
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(node);
  return host;
}

function getTrigger(host: HTMLElement): HTMLButtonElement {
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-mini-cart-trigger"]',
  );
  if (!trigger) {
    throw new Error("The mini cart trigger did not render.");
  }
  return trigger;
}

function getPanel(host: HTMLElement): HTMLElement {
  const panel = host.querySelector<HTMLElement>(
    '[data-slot="site-header-mini-cart-panel"]',
  );
  if (!panel) {
    throw new Error("The mini cart panel did not render.");
  }
  return panel;
}

function mountControlled(initialOpen: boolean, initialRouteKey = "/start") {
  const changes: boolean[] = [];
  function Harness({ routeKey }: { routeKey: string }) {
    const [open, setOpen] = useState(initialOpen);
    return (
      <div>
        <button type="button" data-slot="outside">
          Outside
        </button>
        <SiteHeaderMiniCart
          {...baseProps}
          open={open}
          onOpenChange={(next) => {
            changes.push(next);
            setOpen(next);
          }}
          routeKey={routeKey}
        />
      </div>
    );
  }
  const rendered = mount(<Harness routeKey={initialRouteKey} />);
  return { ...rendered, Harness, changes };
}

function tick() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

test("the badge is hidden at 0, shows the count at 2 and caps at 99+", () => {
  const badgeSlot = '[data-slot="site-header-mini-cart-badge"]';

  const zero = renderMarkup(<SiteHeaderMiniCart {...baseProps} count={0} />);
  expect(zero.querySelector(badgeSlot)).toBeNull();

  const two = renderMarkup(<SiteHeaderMiniCart {...baseProps} count={2} />);
  expect(two.querySelector(badgeSlot)?.textContent).toBe("2");
  expect(two.querySelector(badgeSlot)?.getAttribute("aria-hidden")).toBe(
    "true",
  );

  const ninetyNine = renderMarkup(
    <SiteHeaderMiniCart {...baseProps} count={99} />,
  );
  expect(ninetyNine.querySelector(badgeSlot)?.textContent).toBe("99");

  const hundred = renderMarkup(
    <SiteHeaderMiniCart {...baseProps} count={100} />,
  );
  expect(hundred.querySelector(badgeSlot)?.textContent).toBe("99+");
});

test("the trigger opens the named dialog and the close button closes it and returns focus", async () => {
  const { host } = mount(<SiteHeaderMiniCart {...baseProps} />);
  const trigger = getTrigger(host);
  const panel = getPanel(host);

  expect(panel.hidden).toBe(true);
  expect(panel.classList.contains("hidden")).toBe(true);
  expect(panel.getAttribute("role")).toBe("dialog");
  expect(panel.getAttribute("aria-label")).toBe("Mini cart");
  expect(trigger.getAttribute("aria-label")).toBe("cart 2");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(trigger.querySelector("svg")?.getAttribute("width")).toBe("20");
  expect(trigger.querySelector("svg")?.getAttribute("height")).toBe("20");

  flushSync(() => {
    trigger.click();
  });
  await tick();

  expect(panel.hidden).toBe(false);
  expect(panel.classList.contains("hidden")).toBe(false);
  expect(trigger.getAttribute("aria-expanded")).toBe("true");

  const close = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-mini-cart-close"]',
  );
  if (!close) {
    throw new Error("The mini cart close button did not render.");
  }
  expect(close.getAttribute("aria-label")).toBe("Close");
  expect(close.getAttribute("title")).toBe("Close");

  flushSync(() => {
    close.click();
  });
  await tick();

  expect(panel.hidden).toBe(true);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(trigger);
});

test("the closed panel is hidden with display none and the open panel is visible", () => {
  const closed = renderMarkup(<SiteHeaderMiniCart {...baseProps} />);
  expect(getPanel(closed).hidden).toBe(true);
  expect(getPanel(closed).classList.contains("hidden")).toBe(true);

  const open = renderMarkup(<SiteHeaderMiniCart {...baseProps} open />);
  expect(getPanel(open).hidden).toBe(false);
  expect(getPanel(open).classList.contains("hidden")).toBe(false);
  expect(
    getPanel(open).querySelector('[data-slot="site-header-mini-cart-sheet"]'),
  ).not.toBeNull();
});

test("an outside press closes the panel and a press inside keeps it open", () => {
  const outside = mountControlled(true);
  const panel = getPanel(outside.host);
  const outsideButton = outside.host.querySelector<HTMLButtonElement>(
    '[data-slot="outside"]',
  );
  if (!outsideButton) {
    throw new Error("The outside control did not render.");
  }
  flushSync(() => {
    outsideButton.dispatchEvent(new Event("pointerdown", { bubbles: true }));
  });
  expect(panel.hidden).toBe(true);
  expect(outside.changes).toEqual([false]);

  const inside = mountControlled(true);
  const insidePanel = getPanel(inside.host);
  const link = inside.host.querySelector<HTMLAnchorElement>(
    '[data-slot="site-header-mini-cart-item-link"]',
  );
  if (!link) {
    throw new Error("The mini cart item link did not render.");
  }
  flushSync(() => {
    link.dispatchEvent(new Event("pointerdown", { bubbles: true }));
  });
  expect(insidePanel.hidden).toBe(false);
  expect(inside.changes).toEqual([]);
});

test("Escape closes the panel and prevents the default action", () => {
  const { host, changes } = mountControlled(true);
  const panel = getPanel(host);
  const event = new KeyboardEvent("keydown", {
    key: "Escape",
    bubbles: true,
    cancelable: true,
  });
  flushSync(() => {
    document.dispatchEvent(event);
  });
  expect(panel.hidden).toBe(true);
  expect(changes).toEqual([false]);
  expect(event.defaultPrevented).toBe(true);
});

test("a routeKey change closes the panel while an unchanged routeKey keeps it open", async () => {
  const { host, Harness, changes, rerender } = mountControlled(true, "/one");
  expect(changes).toEqual([]);
  expect(getPanel(host).hidden).toBe(false);

  rerender(<Harness routeKey="/two" />);
  await tick();
  expect(getPanel(host).hidden).toBe(true);
  expect(changes).toEqual([false]);
});

test("each item renders its link, image, name, price and delete button", () => {
  const { host } = mount(<SiteHeaderMiniCart {...baseProps} open />);
  const panel = getPanel(host);
  const links = Array.from(
    panel.querySelectorAll<HTMLAnchorElement>(
      '[data-slot="site-header-mini-cart-item-link"]',
    ),
  );
  expect(links.map((link) => link.getAttribute("href"))).toEqual([
    "/courses/cc",
    "/courses/cissp",
  ]);
  expect(links.map((link) => link.textContent?.trim())).toEqual([
    "CC training kit$ 249.00",
    "CISSP bundle$ 399.00",
  ]);

  const images = Array.from(panel.querySelectorAll<HTMLImageElement>("img"));
  expect(images.map((image) => image.getAttribute("src"))).toEqual([
    "https://placehold.org/160x160",
    "https://placehold.org/160x160",
  ]);
  expect(images.map((image) => image.getAttribute("alt"))).toEqual([
    "CC training kit",
    "CISSP bundle",
  ]);

  const removeButtons = Array.from(
    panel.querySelectorAll<HTMLButtonElement>(
      '[data-slot="site-header-mini-cart-remove"]',
    ),
  );
  expect(removeButtons).toHaveLength(2);
  for (const button of removeButtons) {
    expect(button.getAttribute("aria-label")).toBe("Delete product");
  }
});

test("the delete button calls onRemoveItem with the item id", () => {
  const onRemoveItem = vi.fn();
  const { host } = mount(
    <SiteHeaderMiniCart {...baseProps} open onRemoveItem={onRemoveItem} />,
  );
  const removeButtons = Array.from(
    host.querySelectorAll<HTMLButtonElement>(
      '[data-slot="site-header-mini-cart-remove"]',
    ),
  );
  flushSync(() => {
    removeButtons[1]?.click();
  });
  expect(onRemoveItem).toHaveBeenCalledTimes(1);
  expect(onRemoveItem).toHaveBeenCalledWith("cissp");
});

test("the footer shows subtotal, taxes, total, the checkout CTA and the note", () => {
  const host = renderMarkup(<SiteHeaderMiniCart {...baseProps} open />);
  const footer = host.querySelector<HTMLElement>(
    '[data-slot="site-header-mini-cart-footer"]',
  );
  if (!footer) {
    throw new Error("The mini cart footer did not render.");
  }
  expect(
    footer.querySelector('[data-slot="site-header-mini-cart-subtotal"]')
      ?.textContent,
  ).toBe("$ 648.00");
  expect(
    footer.querySelector('[data-slot="site-header-mini-cart-taxes"]')
      ?.textContent,
  ).toBe("$ 0.00");
  expect(
    footer.querySelector('[data-slot="site-header-mini-cart-total"]')
      ?.textContent,
  ).toBe("$ 648.00");
  expect(footer.textContent).toContain("Subtotal");
  expect(footer.textContent).toContain("Taxes");
  expect(footer.textContent).toContain("Total");
  expect(footer.textContent).toContain("Go to Cart & Checkout");
  expect(footer.textContent).toContain(
    "Taxes will be calculated as part of checkout.",
  );
  const cta = footer.querySelector<HTMLAnchorElement>(
    '[data-slot="site-header-mini-cart-checkout"]',
  );
  expect(cta?.tagName).toBe("A");
  expect(cta?.getAttribute("href")).toBe("/cart");
});

test("the onCheckout checkout renders a button and calls onCheckout", () => {
  const onCheckout = vi.fn();
  const { host } = mount(
    <SiteHeaderMiniCart {...baseProps} open checkout={{ onCheckout }} />,
  );
  const cta = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-mini-cart-checkout"]',
  );
  if (!cta) {
    throw new Error("The checkout CTA did not render.");
  }
  expect(cta.tagName).toBe("BUTTON");
  flushSync(() => {
    cta.click();
  });
  expect(onCheckout).toHaveBeenCalledTimes(1);
});

test("is uncontrolled by default and controlled with open and onOpenChange", () => {
  const uncontrolled = mount(<SiteHeaderMiniCart {...baseProps} />);
  const trigger = getTrigger(uncontrolled.host);
  expect(getPanel(uncontrolled.host).hidden).toBe(true);
  flushSync(() => {
    trigger.click();
  });
  expect(getPanel(uncontrolled.host).hidden).toBe(false);
  flushSync(() => {
    trigger.click();
  });
  expect(getPanel(uncontrolled.host).hidden).toBe(true);

  const changes: boolean[] = [];
  const controlled = mount(
    <SiteHeaderMiniCart
      {...baseProps}
      open
      onOpenChange={(next) => {
        changes.push(next);
      }}
    />,
  );
  expect(getPanel(controlled.host).hidden).toBe(false);
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(changes).toEqual([false]);
  expect(getPanel(controlled.host).hidden).toBe(false);
});
