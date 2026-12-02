import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { VisuallyHidden } from "./VisuallyHidden";

const copy: CSSProperties = {
  color: "var(--foreground)",
  margin: 0,
};

const hint: CSSProperties = {
  color: "var(--muted-foreground)",
  fontSize: "0.875rem",
  margin: "0 0 0.5rem",
};

/**
 * VisuallyHidden clips text and leaves it in the accessibility tree.
 * The words are not aria-hidden. A screen reader can still read them.
 */
const meta = {
  title: "particles/VisuallyHidden",
  component: VisuallyHidden,
  tags: ["autodocs"],
  args: {
    children: "the draft",
  },
  argTypes: {
    children: {
      control: "text",
      description: "Simple clipped label (string only)",
    },
    className: { table: { disable: true } },
  },
  // Re-enable a simple string `children` knob; keep other global hides.
  parameters: {
    controls: {
      exclude: /^(className|asChild|ref|dangerouslySetInnerHTML|on[A-Z].*)$/,
    },
  },
} satisfies Meta<typeof VisuallyHidden>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Args-driven playground: visible chrome + text knob for the clipped label.
 * Gallery story below stays render-only.
 */
export const Playground: Story = {
  render: (args) => (
    <div>
      <p style={hint}>
        Visible Save label; the Controls text is clipped but stays in the
        accessibility tree.
      </p>
      <p style={copy}>
        Save
        <VisuallyHidden {...args} />
      </p>
    </div>
  ),
};

/** Visible text plus clipped words that stay available to assistive tech. */
export const Label: Story = {
  render: () => (
    <p style={copy}>
      Save
      <VisuallyHidden> the draft</VisuallyHidden>
    </p>
  ),
};
