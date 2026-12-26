import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef } from "react";
import { Link } from "../../atoms/link";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteHeader } from "./SiteHeader";
import type { SiteHeaderProps } from "./types";

const guidance = {
  tipsLabel: "Try the following",
  tips: [
    "Check the spelling and try again.",
    "Search for shorter, simpler terms.",
    "Search for something less specific.",
  ],
  recommendedLabel: "ISC2 recommends",
  recommended: [
    { label: "ISC2 certification training", href: "#training" },
    { label: "ISC2 certifications", href: "#certifications" },
    { label: "ISC2 events and webinars", href: "#events" },
  ],
  quickLabel: "Quick access",
  quickLinks: [{ label: "My courses", href: "#courses" }],
} as const;

const headerProps: SiteHeaderProps = {
  brand: (
    <Link href="#top" variant="foreground" underline={false}>
      ISC2 Chapter Spain
    </Link>
  ),
  menus: [
    {
      id: "chapter",
      label: "Chapter",
      content: (
        <SiteHeaderTextSubmenu
          title="Chapter"
          links={[
            { label: "Home", href: "#content" },
            { label: "Board", href: "#board" },
            { label: "Contact", href: "#contact" },
          ]}
        />
      ),
    },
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

type HeaderPanel = "none" | "search" | "menu";

function HeaderDemo({
  panel,
  showCart = true,
}: {
  panel: HeaderPanel;
  showCart?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = containerRef.current;
    if (!host || panel === "none") {
      return;
    }
    const slot =
      panel === "search"
        ? "site-header-utility-search"
        : "site-header-menu-trigger";
    host.querySelector<HTMLButtonElement>(`[data-slot="${slot}"]`)?.click();
  }, [panel]);
  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-background text-foreground"
    >
      <SiteHeader {...headerProps} showCart={showCart} />
      <main id="content" className="px-8 py-10">
        <h1 className="text-2xl font-semibold">Page content</h1>
        <p className="mt-4 max-w-prose text-sm">
          The header stays sticky at the top while the page scrolls. An open
          search or menu panel sits below the nav and overlays this content, so
          the header box keeps its height.
        </p>
        <p className="mt-4 max-w-prose text-sm">
          Only one panel is open at a time: opening search closes an open menu
          and the opposite.
        </p>
      </main>
    </div>
  );
}

/**
 * SiteHeader is the sticky chapter header: a gray utility bar with the
 * optional CTA, search trigger, currency select and the composed mini cart,
 * then the nav
 * with the brand and one trigger per menu, followed by the overlay panels
 * for search and each menu.
 */
const meta = {
  title: "organisms/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    brand: { control: false },
    menus: { control: false },
    utilityCta: { control: false },
    cart: { control: false },
    currency: { control: false },
    guidanceItems: { control: false },
  },
} satisfies Meta<typeof SiteHeader>;

export default meta;

type Story = StoryObj<typeof SiteHeader>;

/** The header at rest: every panel closed and hidden. */
export const Closed: Story = {
  render: () => <HeaderDemo panel="none" />,
};

/** The search panel open below the nav, overlaying the page content. */
export const SearchOpen: Story = {
  render: () => <HeaderDemo panel="search" />,
};

/** The first menu panel open below the nav, overlaying the page content. */
export const MenuOpen: Story = {
  render: () => <HeaderDemo panel="menu" />,
};

/** `showCart` false drops the currency select and the mini cart from the bar. */
export const WithoutCart: Story = {
  render: () => <HeaderDemo panel="none" showCart={false} />,
};
