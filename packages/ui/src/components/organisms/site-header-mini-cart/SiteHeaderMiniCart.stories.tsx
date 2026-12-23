import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SiteHeaderMiniCart } from "./SiteHeaderMiniCart";
import type { SiteHeaderMiniCartItem, SiteHeaderMiniCartProps } from "./types";

const items: SiteHeaderMiniCartItem[] = [
  {
    id: "cc",
    href: "/courses/cc",
    name: "Certified in Cybersecurity training kit",
    price: "$ 249.00",
    image: {
      src: "https://placehold.org/160x160",
      alt: "Certified in Cybersecurity training kit",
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

/**
 * SiteHeaderMiniCart is the header cart trigger and its slide-in panel. The
 * trigger shows the item count badge (hidden at 0, capped at 99+). The panel
 * shows the items, the totals, the checkout CTA, and the note. It closes on an
 * outside press, Escape, a route change, or its close button.
 */
const meta = {
  title: "organisms/SiteHeaderMiniCart",
  component: SiteHeaderMiniCart,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    count: 2,
    items,
    subtotal: "$ 648.00",
    taxes: "$ 0.00",
    total: "$ 648.00",
    onRemoveItem: () => {},
    checkout: { href: "/cart" },
  },
  argTypes: {
    count: { control: "number" },
    subtotal: { control: "text" },
    taxes: { control: "text" },
    total: { control: "text" },
  },
} satisfies Meta<typeof SiteHeaderMiniCart>;

export default meta;

type Story = StoryObj<typeof SiteHeaderMiniCart>;

function MiniCartDemo(props: SiteHeaderMiniCartProps) {
  const [open, setOpen] = useState(props.open ?? false);
  return (
    <div className="min-h-96 bg-background text-foreground">
      <header className="flex h-20 items-center justify-end border-b border-border px-6">
        <SiteHeaderMiniCart
          {...props}
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            props.onOpenChange?.(next);
          }}
        />
      </header>
      <main>
        <p className="px-6 py-10 text-sm">
          Page content stays below the header and under the open panel.
        </p>
      </main>
    </div>
  );
}

/** The trigger shows no badge at 0 and the panel is closed. */
export const BadgeZero: Story = {
  args: {
    count: 0,
  },
  render: (args) => <MiniCartDemo {...args} />,
};

/** The trigger shows the count 2 and the panel is closed. */
export const BadgeTwo: Story = {
  render: (args) => <MiniCartDemo {...args} />,
};

/** The trigger caps a high count at 99+. */
export const BadgeHundred: Story = {
  args: {
    count: 100,
  },
  render: (args) => <MiniCartDemo {...args} />,
};

/** The open panel with items, totals, the checkout CTA and the note. */
export const Open: Story = {
  args: {
    open: true,
  },
  render: (args) => <MiniCartDemo {...args} />,
};
