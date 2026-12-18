import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "./Link";
import { linkVariantNames } from "./types";

const linkTargetOptions = ["_self", "_blank"] as const;

/**
 * Link navigates to a URL.
 * It is an anchor, underlined by default, and colored with a semantic text token.
 * `underline={false}` drops the underline for whole-card, navigation and footer
 * links that stay identifiable without color.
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
    underline: true,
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
    underline: {
      control: "boolean",
      description:
        "Underline the link; off for card, navigation and footer links that keep another non-color cue",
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

/**
 * The opt-out keeps the anchor, the focus ring and the colour, and adds no
 * hover underline. It is for a card, row or footer destination that stays
 * identifiable without color; never for a link inside running prose.
 */
export const WithoutUnderline: Story = {
  render: () => (
    <div className="flex flex-col gap-2 text-foreground">
      <p>
        A card link:{" "}
        <Link href="/events" underline={false}>
          Events
        </Link>
      </p>
      <p>
        Still identifiable by its row:{" "}
        <Link href="/ds" variant="muted" underline={false}>
          Archive
        </Link>
      </p>
    </div>
  ),
};
