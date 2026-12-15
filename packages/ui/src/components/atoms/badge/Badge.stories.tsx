import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { badgeVariantNames } from "./types";

/**
 * Badge labels a short status.
 * `variant` follows the shadcn badge and adds `brand-dark`. A plain badge is a span. `asChild` can make it a link.
 */
const meta = {
  title: "atoms/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: {
    children: "New",
    variant: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [...badgeVariantNames],
      description: "Badge variant",
    },
    children: {
      control: "text",
      description: "Short status label",
    },
    className: { table: { disable: true } },
    asChild: { table: { disable: true } },
  },
  // Re-enable a simple string `children` knob; keep other global hides.
  parameters: {
    controls: {
      exclude: /^(className|asChild|ref|dangerouslySetInnerHTML|on[A-Z].*)$/,
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Gallery stories below stay render-only. */
export const Playground: Story = {};

/** Primary fill with primary-foreground text. */
export const Default: Story = {
  args: {
    children: "New",
  },
};

/** The shadcn variants plus brand-dark. Destructive text is white. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
      <Badge variant="brand-dark">Brand dark</Badge>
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
