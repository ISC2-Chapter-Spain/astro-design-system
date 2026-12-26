// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { Button } from "../../atoms/button";
import { Link } from "../../atoms/link";
import { SiteHeaderUtilityBar } from "./SiteHeaderUtilityBar";
import type { SiteHeaderUtilityBarProps } from "./types";

const search = (
  <Button
    type="button"
    variant="ghost"
    size="icon"
    className="text-white-00"
    aria-label="Open search"
  >
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" />
    </svg>
  </Button>
);

const currency = {
  label: "Currency",
  value: "usd",
  options: [
    { value: "usd", label: "USD $" },
    { value: "eur", label: "EUR €" },
  ],
};

const cart = {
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
};

const barProps: SiteHeaderUtilityBarProps = {
  utilityCta: (
    <Link href="#register" variant="foreground" className="text-white-00">
      Register for exam
    </Link>
  ),
  search,
  currency,
  cart,
};

function page(node: React.ReactNode): string {
  return renderToStaticMarkup(
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50">
        <div className="relative">
          {node}
          <nav aria-label="Main">
            <Link href="/ds">ISC2 Chapter Spain</Link>
          </nav>
        </div>
      </header>
      <main id="content">
        <h1>Page content</h1>
        <p>Text under the header.</p>
      </main>
    </div>,
  );
}

test("the utility bar has no axe violations", async () => {
  await expectNoA11yViolations(page(<SiteHeaderUtilityBar {...barProps} />));
});

test("the utility bar without a CTA has no axe violations", async () => {
  await expectNoA11yViolations(
    page(
      <SiteHeaderUtilityBar search={search} currency={currency} cart={cart} />,
    ),
  );
});

test("the utility bar without the cart group has no axe violations", async () => {
  await expectNoA11yViolations(
    page(
      <SiteHeaderUtilityBar
        utilityCta={barProps.utilityCta}
        showCart={false}
        search={search}
        cart={cart}
      />,
    ),
  );
});
