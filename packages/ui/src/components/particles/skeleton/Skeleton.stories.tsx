import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Skeleton } from "./Skeleton";
import { type SkeletonRounded, skeletonSizes } from "./types";

const label: CSSProperties = {
  color: "var(--foreground)",
  margin: 0,
};

const skeletonRoundedOptions = [
  "none",
  "sm",
  "md",
  "lg",
  "full",
] as const satisfies readonly SkeletonRounded[];

/**
 * Skeleton shows a muted loading placeholder.
 * It is hidden from assistive tech by default. Size is a spacing-scale footprint.
 */
const meta = {
  title: "particles/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  args: {
    size: "text",
    rounded: "md",
    ariaHidden: true,
  },
  argTypes: {
    size: {
      control: "select",
      options: [...skeletonSizes],
      description: "Placeholder footprint on the spacing scale",
    },
    rounded: {
      control: "select",
      options: [...skeletonRoundedOptions],
      description: "Corner radius",
    },
    ariaHidden: {
      control: "boolean",
      description: "Hide the placeholder from the accessibility tree",
    },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Gallery stories below stay render-only. */
export const Playground: Story = {
  render: (args) => (
    <div className="w-64">
      <Skeleton {...args} />
    </div>
  ),
};

/** The default text line. */
export const Text: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-2">
      <p style={label}>Text</p>
      <Skeleton />
    </div>
  ),
};

/** Footprints for a title, an avatar, a thumbnail, and a card. */
export const Sizes: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <Skeleton size="title" />
      <Skeleton size="avatar" rounded="full" />
      <Skeleton size="thumbnail" />
      <Skeleton size="card" />
    </div>
  ),
};
