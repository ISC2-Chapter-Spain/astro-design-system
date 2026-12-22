import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { buttonSizeNames, buttonVariantNames } from "./types";

/**
 * Button triggers an action.
 * `variant` and `size` follow the shadcn button. The default fill is the primary token.
 */
const meta = {
  title: "atoms/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Save",
    variant: "default",
    size: "default",
    disabled: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: [...buttonVariantNames],
      description: "shadcn button variant",
    },
    size: {
      control: "select",
      options: [...buttonSizeNames],
      description: "Button footprint",
    },
    disabled: {
      control: "boolean",
      description: "Disable the control",
    },
    children: {
      control: "text",
      description: "Button label",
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
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Gallery stories below stay render-only. */
export const Playground: Story = {};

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

/** Closed, open, hover, and active states of the site header menu trigger. */
export const SiteHeaderMenuTriggerStates: Story = {
  render: () => (
    <div className="flex w-56 flex-col gap-2">
      <Button
        variant="siteHeaderMenuTrigger"
        aria-expanded="false"
        aria-controls="site-header-menu-closed"
      >
        Certification
      </Button>
      <Button
        variant="siteHeaderMenuTrigger"
        aria-expanded="true"
        aria-controls="site-header-menu-open"
      >
        Certification
      </Button>
      <div className="[&_button]:bg-accent [&_button]:text-foreground [&_svg]:opacity-100">
        <Button
          variant="siteHeaderMenuTrigger"
          aria-expanded="false"
          aria-controls="site-header-menu-hover"
        >
          Hover
        </Button>
      </div>
      <div className="[&_button]:bg-accent [&_button]:text-foreground [&_svg]:opacity-100">
        <Button
          variant="siteHeaderMenuTrigger"
          aria-expanded="false"
          aria-controls="site-header-menu-active"
        >
          Active
        </Button>
      </div>
      <div id="site-header-menu-closed" hidden />
      <div id="site-header-menu-open" hidden />
      <div id="site-header-menu-hover" hidden />
      <div id="site-header-menu-active" hidden />
    </div>
  ),
};
