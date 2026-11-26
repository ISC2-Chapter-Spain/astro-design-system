import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { VisuallyHidden } from "./VisuallyHidden";

const copy: CSSProperties = {
  color: "var(--foreground)",
  margin: 0,
};

/**
 * VisuallyHidden clips text and leaves it in the accessibility tree.
 * The words are not aria-hidden. A screen reader can still read them.
 */
const meta = {
  title: "particles/VisuallyHidden",
  component: VisuallyHidden,
  tags: ["autodocs"],
} satisfies Meta<typeof VisuallyHidden>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Visible text plus clipped words that stay available to assistive tech. */
export const Label: Story = {
  render: () => (
    <p style={copy}>
      Save
      <VisuallyHidden> the draft</VisuallyHidden>
    </p>
  ),
};
