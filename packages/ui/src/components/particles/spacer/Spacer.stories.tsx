import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Spacer } from "./Spacer";

const marker: CSSProperties = {
  background: "var(--muted)",
  color: "var(--foreground)",
  padding: "var(--spacing)",
};

/**
 * Spacer reserves empty space on one or both axes.
 * Size is a spacing-scale step. The element stays out of the accessibility tree by default.
 */
const meta = {
  title: "particles/Spacer",
  component: Spacer,
  tags: ["autodocs"],
} satisfies Meta<typeof Spacer>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A vertical spacer of the default size, 4, between two markers. */
export const Vertical: Story = {
  render: () => (
    <div className="flex flex-col">
      <div style={marker}>Above</div>
      <Spacer />
      <div style={marker}>Below</div>
    </div>
  ),
};

/** A horizontal spacer of size 8 between two markers. */
export const Horizontal: Story = {
  render: () => (
    <div className="flex flex-row">
      <div style={marker}>Left</div>
      <Spacer axis="horizontal" size={8} />
      <div style={marker}>Right</div>
    </div>
  ),
};

/** Both axes reserve width and height from the same step. */
export const BothAxes: Story = {
  render: () => (
    <div className="flex flex-row items-start">
      <div style={marker}>Start</div>
      <Spacer axis="both" size={12} />
      <div style={marker}>End</div>
    </div>
  ),
};
