import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Separator } from "./Separator";
import { separatorOrientationNames } from "./types";

const copy: CSSProperties = {
  color: "var(--foreground)",
  margin: 0,
};

/**
 * Separator draws a one-pixel rule with the border token.
 * It is decorative by default. Set `decorative` to false when the break is a separator.
 */
const meta = {
  title: "atoms/Separator",
  component: Separator,
  tags: ["autodocs"],
  args: {
    orientation: "horizontal",
    decorative: true,
  },
  argTypes: {
    orientation: {
      control: "select",
      options: [...separatorOrientationNames],
      description: "Which axis the rule follows",
    },
    decorative: {
      control: "boolean",
      description: "When true, remove the rule from the accessibility tree",
    },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Separator>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: (args) => {
    const vertical = args.orientation === "vertical";
    return (
      <div
        className={
          vertical
            ? "flex h-16 flex-row items-stretch gap-4"
            : "flex w-64 flex-col gap-4"
        }
      >
        <p style={copy}>Start</p>
        <Separator {...args} />
        <p style={copy}>End</p>
      </div>
    );
  },
};

/** A decorative horizontal rule between two lines of text. */
export const Horizontal: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <p style={copy}>Account</p>
      <Separator />
      <p style={copy}>Preferences</p>
    </div>
  ),
};

/** A decorative vertical rule. The parent gives it a height. */
export const Vertical: Story = {
  render: () => (
    <div className="flex h-16 flex-row items-stretch gap-4">
      <p style={copy}>Start</p>
      <Separator orientation="vertical" />
      <p style={copy}>End</p>
    </div>
  ),
};

/** A real separator. Assistive tech can find the break. */
export const Semantic: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <p style={copy}>Members</p>
      <Separator decorative={false} />
      <p style={copy}>Guests</p>
    </div>
  ),
};
