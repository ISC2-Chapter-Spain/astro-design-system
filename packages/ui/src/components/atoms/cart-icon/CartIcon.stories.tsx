import type { Meta, StoryObj } from "@storybook/react-vite";
import { CartIcon } from "./CartIcon";
import type { CartIconProps } from "./types";

/**
 * The seven steps of the shadcn icon scale the repo already uses through
 * Tailwind utilities. The story arg composes the atom's `className` as
 * `<step> shrink-0`, so the Docs Controls table can switch size without a
 * `className` text field, which the preview hides by policy.
 */
const cartIconSizeSteps = [
  "size-3",
  "size-4",
  "size-5",
  "size-6",
  "size-8",
  "size-10",
  "size-12",
] as const;

type CartIconSizeStep = (typeof cartIconSizeSteps)[number];

type CartIconStoryArgs = CartIconProps & {
  size: CartIconSizeStep;
};

/**
 * CartIcon draws the confirmed cart (basket) glyph as inline SVG.
 * It is decorative; the control that renders it owns the accessible name.
 * The size control offers the seven steps of the icon scale and composes the
 * atom's `className` from the selected step; the atom's own default stays
 * `size-5 shrink-0`.
 */
const meta = {
  title: "atoms/CartIcon",
  component: CartIcon,
  tags: ["autodocs"],
  args: {
    size: "size-5",
  },
  argTypes: {
    size: {
      control: "select",
      options: [...cartIconSizeSteps],
      description:
        "Icon size step composed into the atom className as <step> shrink-0",
    },
    className: { table: { disable: true } },
  },
  render: (args) => (
    <div className="inline-flex items-center gap-2 text-foreground">
      <CartIcon className={`${args.size} shrink-0`} />
    </div>
  ),
} satisfies Meta<CartIconStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The icon at the default `size-5 shrink-0` step, painting with the inherited text color. */
export const Default: Story = {};

/**
 * A caller class name replaces the default `size-5 shrink-0` pair: the fixture
 * keeps three steps side by side. The size select drives the args-driven meta
 * render and `Default`.
 */
export const OverriddenSize: Story = {
  render: () => (
    <div className="inline-flex items-center gap-4 text-foreground">
      <CartIcon className="size-4 shrink-0" />
      <CartIcon className="size-6 shrink-0" />
      <CartIcon className="size-10 shrink-0" />
    </div>
  ),
};
