import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

/**
 * Badge labels a short status.
 * `variant` follows the shadcn badge. A plain badge is a span. `asChild` can make it a link.
 */
const meta = {
  title: "atoms/Badge",
  component: Badge,
  tags: ["autodocs"],
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Primary fill with primary-foreground text. */
export const Default: Story = {
  args: {
    children: "New",
  },
};

/** The shadcn variants. Destructive text is white. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
};

/** `asChild` keeps the link role. Hover uses the anchor color. */
export const AsLink: Story = {
  render: () => (
    <Badge asChild>
      <a href="/docs">Docs</a>
    </Badge>
  ),
};
