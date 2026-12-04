import type { Meta, StoryObj } from "@storybook/react-vite";
import { LinkedInPostShell } from "./LinkedInPostShell";

/**
 * LinkedInPostShell frames a post as a square canvas and a provisional inset.
 * The shell has no post copy and does not publish the post.
 */
const meta = {
  title: "templates/LinkedInPostShell",
  component: LinkedInPostShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof LinkedInPostShell>;

export default meta;

type Story = StoryObj<typeof meta>;

function MediaMark() {
  return <div className="h-full w-full bg-muted" />;
}

function SafeMark() {
  return <div className="h-full w-full bg-background" />;
}

/**
 * Composition-only playground.
 * Slot props are ReactNode fixtures, so Controls are intentionally disabled.
 */
export const Playground: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <LinkedInPostShell id="post" media={<MediaMark />} safe={<SafeMark />} />
  ),
};

/** Media and inset with no words in them. */
export const Empty: Story = {
  render: () => (
    <LinkedInPostShell id="post" media={<MediaMark />} safe={<SafeMark />} />
  ),
};

/** Inset only. Media stays omitted. */
export const Safe: Story = {
  render: () => <LinkedInPostShell id="post" safe={<MediaMark />} />,
};
