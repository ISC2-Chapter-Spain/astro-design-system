import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

/**
 * Button triggers an action.
 * `variant` and `size` follow the shadcn button. The default fill is the primary token.
 */
const meta = {
  title: "atoms/Button",
  component: Button,
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Primary fill with primary-foreground text. */
export const Default: Story = {
  args: {
    children: "Save",
  },
};

/** The shadcn variants. Destructive text is white. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

/** Small, default, large, and icon footprints. */
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Save">
        +
      </Button>
    </div>
  ),
};

/** A disabled control is not focusable. */
export const Disabled: Story = {
  args: {
    children: "Save",
    disabled: true,
  },
};

/** `asChild` keeps the child element and its role. */
export const AsLink: Story = {
  render: () => (
    <Button asChild>
      <a href="/ds">Catalog</a>
    </Button>
  ),
};
