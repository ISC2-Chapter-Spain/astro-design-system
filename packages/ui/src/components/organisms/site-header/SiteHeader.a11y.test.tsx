// @vitest-environment jsdom
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteHeader } from "./SiteHeader";
import type { SiteHeaderProps } from "./types";

const guidance = {
  tipsLabel: "Try the following",
  tips: ["Check the spelling and try again."],
  recommendedLabel: "ISC2 recommends",
  recommended: [{ label: "ISC2 certifications", href: "#certifications" }],
  quickLabel: "Quick access",
  quickLinks: [{ label: "My courses", href: "#courses" }],
} as const;

const headerProps: SiteHeaderProps = {
  brand: <Link href="/ds">ISC2 Chapter Spain</Link>,
  menus: [
    {
      id: "events",
      label: "Events",
      content: (
        <SiteHeaderTextSubmenu
          title="Events"
          links={[
            { label: "Upcoming", href: "#upcoming" },
            { label: "Archive", href: "#archive" },
          ]}
        />
      ),
    },
    {
      id: "chapter",
      label: "Chapter",
      content: (
        <SiteHeaderTextSubmenu
          title="Chapter"
          links={[{ label: "Home", href: "#content" }]}
        />
      ),
    },
  ],
  skipLabel: "Skip to content",
  skipHref: "#content",
  navLabel: "Main",
  utilityCta: (
    <Link href="#register" variant="foreground" className="text-white-00">
      Register for exam
    </Link>
  ),
  currency: {
    label: "Currency",
    value: "usd",
    options: [
      { value: "usd", label: "USD $" },
      { value: "eur", label: "EUR €" },
    ],
  },
  cart: {
    count: 2,
    items: [
      {
        id: "cc",
        href: "#cc",
        name: "CC training kit",
        price: "$ 249.00",
        image: { src: "https://placehold.org/160x160", alt: "CC training kit" },
      },
    ],
    subtotal: "$ 249.00",
    taxes: "$ 0.00",
    total: "$ 249.00",
    onRemoveItem: () => {},
    checkout: { href: "#cart" },
  },
  searchLabel: "Open search",
  placeholder: "Search the site",
  submitLabel: "Search",
  clearLabel: "Clear",
  guidanceItems: guidance,
};

function page(node: React.ReactNode): React.ReactNode {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {node}
      <main id="content">
        <h1>Page content</h1>
        <p>Text under the sticky header.</p>
      </main>
    </div>
  );
}

function mount(node: React.ReactNode): HTMLElement {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub;
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return host;
}

test("the closed header has no axe violations", async () => {
  document.body.innerHTML = renderToStaticMarkup(
    page(<SiteHeader {...headerProps} />),
  );
  await expectNoA11yViolations(document.body.innerHTML);
});

test("the header with the search panel open has no axe violations", async () => {
  const host = mount(page(<SiteHeader {...headerProps} />));
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-utility-search"]',
  );
  if (!trigger) {
    throw new Error("The search trigger did not render.");
  }
  flushSync(() => {
    trigger.click();
  });
  expect(
    host.querySelector<HTMLElement>('[data-slot="site-search"]')?.hidden,
  ).toBe(false);
  await expectNoA11yViolations(host.innerHTML);
});

test("the header with a menu panel open has no axe violations", async () => {
  const host = mount(page(<SiteHeader {...headerProps} />));
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-header-menu-trigger"]',
  );
  if (!trigger) {
    throw new Error("The menu trigger did not render.");
  }
  flushSync(() => {
    trigger.click();
  });
  expect(
    host.querySelector<HTMLElement>('[data-slot="site-header-menu"]')?.hidden,
  ).toBe(false);
  await expectNoA11yViolations(host.innerHTML);
});
