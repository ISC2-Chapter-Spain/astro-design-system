import type { Meta, StoryObj } from "@storybook/react-vite";
import { TrashIcon } from "./TrashIcon";
import type { TrashIconProps } from "./types";

/**
 * The seven steps of the shadcn icon scale the repo already uses through
 * Tailwind utilities. The story arg composes the atom's `className` as
 * `<step> shrink-0`, so the Docs Controls table can switch size without a
 * `className` text field, which the preview hides by policy.
 */
const trashIconSizeSteps = [
  "size-3",
  "size-4",
  "size-5",
  "size-6",
  "size-8",
  "size-10",
  "size-12",
] as const;

type TrashIconSizeStep = (typeof trashIconSizeSteps)[number];

type TrashIconStoryArgs = TrashIconProps & {
  size: TrashIconSizeStep;
};

/**
 * TrashIcon draws the confirmed bin glyph as inline SVG.
 * It is decorative; the control that renders it owns the accessible name.
 * The size control offers the seven steps of the icon scale and composes the
 * atom's `className` from the selected step; the atom's own default stays
 * `size-6 shrink-0`.
 */
const meta = {
  title: "atoms/TrashIcon",
  component: TrashIcon,
  tags: ["autodocs"],
  args: {
    size: "size-6",
  },
  argTypes: {
    size: {
      control: "select",
      options: [...trashIconSizeSteps],
      description:
        "Icon size step composed into the atom className as <step> shrink-0",
    },
    className: { table: { disable: true } },
  },
  render: (args) => (
    <div className="inline-flex items-center gap-2 text-foreground">
      <TrashIcon className={`${args.size} shrink-0`} />
    </div>
  ),
} satisfies Meta<TrashIconStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The icon at its default 24 by 24 size, painting with the inherited text color. */
export const Default: Story = {};

/**
 * A caller class name replaces the default `size-6 shrink-0` pair: the fixture
 * keeps three steps side by side. The size select drives the args-driven meta
 * render and `Default`.
 */
export const OverriddenSize: Story = {
  render: () => (
    <div className="inline-flex items-center gap-4 text-foreground">
      <TrashIcon className="size-4 shrink-0" />
      <TrashIcon className="size-5 shrink-0" />
      <TrashIcon className="size-8 shrink-0" />
    </div>
  ),
};
