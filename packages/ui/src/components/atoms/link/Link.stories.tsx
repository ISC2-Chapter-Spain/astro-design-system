import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "./Link";
import { linkVariantNames } from "./types";

const linkTargetOptions = ["_self", "_blank"] as const;

/**
 * Link navigates to a URL.
 * It is an anchor, underlined, and colored with a semantic text token.
 */
const meta = {
  title: "atoms/Link",
  component: Link,
  tags: ["autodocs"],
  args: {
    href: "/ds",
    children: "Catalog",
    variant: "default",
    target: "_self",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [...linkVariantNames],
      description: "Semantic text color",
    },
    href: {
      control: "text",
      description: "Destination URL",
    },
    children: {
      control: "text",
      description: "Visible link label",
    },
    target: {
      control: "select",
      options: [...linkTargetOptions],
      description: "Link target",
    },
    className: { table: { disable: true } },
    asChild: { table: { disable: true } },
    rel: { table: { disable: true } },
  },
  // Re-enable a simple string `children` knob; keep other global hides.
  parameters: {
    controls: {
      exclude:
        /^(className|asChild|ref|dangerouslySetInnerHTML|on[A-Z].*|rel)$/,
    },
  },
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Gallery stories below stay args- or render-based. */
export const Playground: Story = {};

/** Primary text with an underline. */
export const Default: Story = {
  args: {
    href: "/ds",
    children: "Catalog",
  },
};

/** Primary, muted, and foreground. Each one stays underlined. */
export const Variants: Story = {
  render: () => (
    <p className="flex flex-col gap-2 text-foreground">
      <Link href="/ds">Catalog</Link>
      <Link href="/ds" variant="muted">
        Archive
      </Link>
      <Link href="/ds" variant="foreground">
        Chapter
      </Link>
    </p>
  ),
};

/** A new tab gets rel="noopener noreferrer" when rel is omitted. */
export const External: Story = {
  args: {
    href: "https://www.isc2.org",
    target: "_blank",
    children: "ISC2",
  },
};

/** `asChild` keeps the child anchor and its role. */
export const AsChild: Story = {
  render: () => (
    <Link asChild>
      <a href="/events">Events</a>
    </Link>
  ),
};
