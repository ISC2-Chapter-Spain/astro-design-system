import type { Meta, StoryObj } from "@storybook/react-vite";
import { TrashIcon } from "./TrashIcon";

/**
 * TrashIcon draws the confirmed bin glyph as inline SVG.
 * It is decorative; the control that renders it owns the accessible name.
 */
const meta = {
  title: "atoms/TrashIcon",
  component: TrashIcon,
  tags: ["autodocs"],
  args: {},
  argTypes: {
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof TrashIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The icon at its default 24 by 24 size, painting with the inherited text color. */
export const Default: Story = {
  render: () => (
    <div className="inline-flex items-center gap-2 text-foreground">
      <TrashIcon />
    </div>
  ),
};

/** A caller class name replaces the default `size-6 shrink-0` pair. */
export const OverriddenSize: Story = {
  render: () => (
    <div className="inline-flex items-center gap-4 text-foreground">
      <TrashIcon className="size-4 shrink-0" />
      <TrashIcon className="size-5 shrink-0" />
      <TrashIcon className="size-8 shrink-0" />
    </div>
  ),
};
