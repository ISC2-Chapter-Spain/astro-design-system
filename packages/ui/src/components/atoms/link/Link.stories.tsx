import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "./Link";

/**
 * Link navigates to a URL.
 * It is an anchor, underlined, and colored with a semantic text token.
 */
const meta = {
  title: "atoms/Link",
  component: Link,
  tags: ["autodocs"],
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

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
