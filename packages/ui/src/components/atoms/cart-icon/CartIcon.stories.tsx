import type { Meta, StoryObj } from "@storybook/react-vite";
import { CartIcon } from "./CartIcon";

/**
 * CartIcon draws the confirmed cart (basket) glyph as inline SVG.
 * It is decorative; the control that renders it owns the accessible name.
 */
const meta = {
  title: "atoms/CartIcon",
  component: CartIcon,
  tags: ["autodocs"],
  args: {},
  argTypes: {
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof CartIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The icon at its default 20 by 20 size, painting with the inherited text color. */
export const Default: Story = {
  render: () => (
    <div className="inline-flex items-center gap-2 text-foreground">
      <CartIcon />
    </div>
  ),
};

/** A caller class name replaces the default `size-5 shrink-0` pair. */
export const OverriddenSize: Story = {
  render: () => (
    <div className="inline-flex items-center gap-4 text-foreground">
      <CartIcon className="size-4 shrink-0" />
      <CartIcon className="size-6 shrink-0" />
      <CartIcon className="size-10 shrink-0" />
    </div>
  ),
};
