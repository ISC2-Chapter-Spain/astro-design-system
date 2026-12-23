import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { Button } from "../../atoms/button";
import { Link } from "../../atoms/link";
import { SiteHeaderUtilityBar } from "./SiteHeaderUtilityBar";

/** Fixtures the `utilityCta` control selects from; `none` renders no CTA slot. */
const utilityCtaFixtures = {
  none: null,
  registerExam: { label: "Register for exam", href: "#register" },
  joinChapter: { label: "Join the chapter", href: "#join" },
} as const;

type UtilityCtaFixture = keyof typeof utilityCtaFixtures;

const utilityCtaFixtureNames = Object.keys(
  utilityCtaFixtures,
) as UtilityCtaFixture[];

/** Playground knobs around the bar fixtures; the injected slots stay fixed. */
type SiteHeaderUtilityBarPlaygroundArgs = {
  utilityCta: UtilityCtaFixture;
  showCart: boolean;
};

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 100 100"
      width="16"
      height="16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="43" cy="43" r="25" stroke="currentColor" strokeWidth="8" />
      <path
        d="M61 61 82 82"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Search trigger fixture: the header injects the real one. */
const searchFixture = (
  <Button
    type="button"
    variant="ghost"
    size="icon"
    className="text-white-00"
    aria-label="Open search"
  >
    <SearchIcon />
  </Button>
);

/** Cart group fixture: the currency select and the mini cart trigger sit here. */
const cartFixture = (
  <Link
    href="#cart"
    variant="foreground"
    className="px-2 text-xs text-white-00"
  >
    Cart (2)
  </Link>
);

function utilityCtaNode(fixture: UtilityCtaFixture): ReactNode {
  const entry = utilityCtaFixtures[fixture];
  if (!entry) {
    return undefined;
  }
  return (
    <Button type="button" variant="ghost" size="sm" className="text-white-00">
      {entry.label}
    </Button>
  );
}

/**
 * The bar floats at the top edge of the header, so every story paints it over
 * a navigation row inside a positioned frame, the way `SiteHeader` does.
 */
function BarFrame({ children }: { children: ReactNode }) {
  return (
    <header className="relative min-h-40 bg-background">
      {children}
      <nav
        aria-label="Main"
        className="flex min-h-40 items-start gap-6 px-4 pt-16"
      >
        <Link href="/ds" variant="foreground">
          ISC2 Chapter Spain
        </Link>
      </nav>
    </header>
  );
}

/**
 * SiteHeaderUtilityBar is the dark utility tab of the header: the optional
 * caller CTA, the search trigger the header injects and the cart group with the
 * currency select and the mini cart trigger. It is absolutely positioned at the
 * top edge of the header and paints over the navigation row instead of pushing
 * it down. `showCart` false drops the whole cart group.
 */
const meta = {
  title: "organisms/SiteHeaderUtilityBar",
  component: SiteHeaderUtilityBar,
  tags: ["autodocs"],
  args: {
    utilityCta: "registerExam",
    showCart: true,
  },
  argTypes: {
    utilityCta: {
      control: "select",
      options: [...utilityCtaFixtureNames],
      description:
        "CTA fixture rendered as a design-system Button; none renders no CTA slot",
    },
    showCart: {
      control: "boolean",
      description:
        "Show the cart group (currency select and mini cart trigger)",
    },
    search: { table: { disable: true } },
    cart: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    controls: {
      include: ["utilityCta", "showCart"],
    },
  },
} satisfies Meta<SiteHeaderUtilityBarPlaygroundArgs>;

export default meta;

type Story = StoryObj<SiteHeaderUtilityBarPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ utilityCta, showCart }) => (
    <BarFrame>
      <SiteHeaderUtilityBar
        utilityCta={utilityCtaNode(utilityCta)}
        showCart={showCart}
        search={searchFixture}
        cart={cartFixture}
      />
    </BarFrame>
  ),
};

/** The bar with a CTA, the search trigger and the cart group. */
export const Default: Story = {
  render: () => (
    <BarFrame>
      <SiteHeaderUtilityBar
        utilityCta={utilityCtaNode("registerExam")}
        search={searchFixture}
        cart={cartFixture}
      />
    </BarFrame>
  ),
};

/** Another CTA fixture in the first slot: the caller owns the label and destination. */
export const WithUtilityCta: Story = {
  render: () => (
    <BarFrame>
      <SiteHeaderUtilityBar
        utilityCta={utilityCtaNode("joinChapter")}
        search={searchFixture}
        cart={cartFixture}
      />
    </BarFrame>
  ),
};

/** `showCart` false drops the currency select and the mini cart trigger. */
export const WithoutCart: Story = {
  render: () => (
    <BarFrame>
      <SiteHeaderUtilityBar
        utilityCta={utilityCtaNode("registerExam")}
        showCart={false}
        search={searchFixture}
        cart={cartFixture}
      />
    </BarFrame>
  ),
};
