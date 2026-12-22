import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteHeaderTextSubmenu } from "./SiteHeaderTextSubmenu";
import type { SiteHeaderTextSubmenuProps } from "./types";

/**
 * SiteHeaderTextSubmenu is a titled vertical list of plain links inside a
 * SiteHeaderMenu: one uppercase level-two heading over a list of anchors.
 */
const meta = {
  title: "molecules/SiteHeaderTextSubmenu",
  component: SiteHeaderTextSubmenu,
  tags: ["autodocs"],
  args: {
    title: "Build New Expertise",
    links: [
      { label: "Explore Education", href: "/professional-development" },
      { label: "Certifications", href: "/certifications" },
      { label: "Member Benefits", href: "/membership" },
    ],
  },
  argTypes: {
    title: { control: "text", description: "Block title" },
    links: { control: "object", description: "Plain destinations in order" },
  },
} satisfies Meta<typeof SiteHeaderTextSubmenu>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Titled vertical link list. */
export const Default: Story = {};

/** Titled link list inside a menu grid cell, proving it takes the cell width. */
export const InGridCell: Story = {
  render: (args: SiteHeaderTextSubmenuProps) => (
    <div className="grid max-w-5xl grid-cols-4 gap-5 p-8">
      <SiteHeaderTextSubmenu {...args} />
    </div>
  ),
};
