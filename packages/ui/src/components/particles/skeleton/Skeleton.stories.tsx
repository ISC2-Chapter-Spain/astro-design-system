import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Skeleton } from "./Skeleton";

const label: CSSProperties = {
  color: "var(--foreground)",
  margin: 0,
};

/**
 * Skeleton shows a muted loading placeholder.
 * It is hidden from assistive tech by default. Size is a spacing-scale footprint.
 */
const meta = {
  title: "particles/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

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
