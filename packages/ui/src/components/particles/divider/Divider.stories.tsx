import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Divider } from "./Divider";

const copy: CSSProperties = {
  color: "var(--foreground)",
  margin: 0,
};

/**
 * Divider draws a decorative rule with the border token.
 * It is not a separator control. Horizontal rules fill the width. Vertical rules fill the height.
 */
const meta = {
  title: "particles/Divider",
  component: Divider,
  tags: ["autodocs"],
} satisfies Meta<typeof Divider>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A horizontal rule between two lines of text. */
export const Horizontal: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <p style={copy}>Account</p>
      <Divider />
      <p style={copy}>Preferences</p>
    </div>
  ),
};

/** A vertical rule between two items. The parent gives it a height. */
export const Vertical: Story = {
  render: () => (
    <div className="flex h-16 flex-row items-stretch gap-4">
      <p style={copy}>Start</p>
      <Divider orientation="vertical" />
      <p style={copy}>End</p>
    </div>
  ),
};
