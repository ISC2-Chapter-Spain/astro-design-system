import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteHeaderMenuInfo } from "./SiteHeaderMenuInfo";
import type { SiteHeaderMenuInfoProps } from "./types";

/**
 * SiteHeaderMenuInfo is the optional title and description block that opens the
 * left side of a SiteHeaderMenu: one level-two heading and one paragraph.
 */
const meta = {
  title: "molecules/SiteHeaderMenuInfo",
  component: SiteHeaderMenuInfo,
  tags: ["autodocs"],
  args: {
    title: "Learning",
    description:
      "ISC2 helps you and your team stay ahead of today's most in-demand cybersecurity skills",
  },
  argTypes: {
    title: { control: "text", description: "Block title" },
    description: { control: "text", description: "Block description" },
  },
} satisfies Meta<typeof SiteHeaderMenuInfo>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Menu info block with a title and a description. */
export const Default: Story = {};

/** Menu info block inside a grid cell, proving it takes the cell width. */
export const InGridCell: Story = {
  render: (args: SiteHeaderMenuInfoProps) => (
    <div className="grid max-w-5xl grid-cols-4 gap-5 p-8">
      <SiteHeaderMenuInfo {...args} />
    </div>
  ),
};
