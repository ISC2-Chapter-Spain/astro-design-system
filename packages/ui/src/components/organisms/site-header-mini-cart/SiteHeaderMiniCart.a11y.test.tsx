// @vitest-environment jsdom
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { SiteHeaderMiniCart } from "./SiteHeaderMiniCart";
import type { SiteHeaderMiniCartProps } from "./types";

const props: SiteHeaderMiniCartProps = {
  count: 2,
  items: [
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
  ],
  subtotal: "$ 249.00",
  taxes: "$ 0.00",
  total: "$ 249.00",
  onRemoveItem: () => {},
  checkout: { href: "/cart" },
};

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return host;
}

test("the closed mini cart has no axe violations", async () => {
  document.body.innerHTML = renderToStaticMarkup(
    <SiteHeaderMiniCart {...props} />,
  );
  expect(
    document
      .querySelector('[data-slot="site-header-mini-cart-panel"]')
      ?.hasAttribute("hidden"),
  ).toBe(true);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("the open mini cart has no axe violations", async () => {
  const host = mount(<SiteHeaderMiniCart {...props} open />);
  expect(
    host
      .querySelector('[data-slot="site-header-mini-cart-panel"]')
      ?.getAttribute("role"),
  ).toBe("dialog");
  await expectNoA11yViolations(host.innerHTML);
});
