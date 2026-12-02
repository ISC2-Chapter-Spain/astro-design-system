import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Spacer } from "./Spacer";
import { type SpacerAxis, spacerSizes } from "./types";

const marker: CSSProperties = {
  background: "var(--muted)",
  color: "var(--foreground)",
  padding: "var(--spacing)",
};

const spacerAxisOptions = [
  "vertical",
  "horizontal",
  "both",
] as const satisfies readonly SpacerAxis[];

/**
 * Spacer reserves empty space on one or both axes.
 * Size is a spacing-scale step. The element stays out of the accessibility tree by default.
 */
const meta = {
  title: "particles/Spacer",
  component: Spacer,
  tags: ["autodocs"],
  args: {
    axis: "vertical",
    size: 4,
    ariaHidden: true,
  },
  argTypes: {
    axis: {
      control: "select",
      options: [...spacerAxisOptions],
      description: "Which axes receive size",
    },
    size: {
      control: "select",
      options: [...spacerSizes],
      description: "Spacing-scale step (not a free number)",
    },
    ariaHidden: {
      control: "boolean",
      description: "Hide the spacer from the accessibility tree",
    },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Spacer>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Gallery stories below stay render-only. */
export const Playground: Story = {
  render: (args) => (
    <div
      className={
        args.axis === "vertical" ? "flex flex-col" : "flex flex-row items-start"
      }
    >
      <div style={marker}>Start</div>
      <Spacer {...args} />
      <div style={marker}>End</div>
    </div>
  ),
};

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
