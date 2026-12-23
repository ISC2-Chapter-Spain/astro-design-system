import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteHeaderImageCta } from "./SiteHeaderImageCta";
import type { SiteHeaderImageCtaProps } from "./types";

/**
 * SiteHeaderImageCta is the optional background-image link block of a
 * SiteHeaderMenu: one square anchor over an image with a bottom title and CTA.
 */
const meta = {
  title: "molecules/SiteHeaderImageCta",
  component: SiteHeaderImageCta,
  tags: ["autodocs"],
  args: {
    href: "/professional-development/ai-security-academy",
    title: "New: ISC2 AI Security Academy",
    linkText: "Explore Flexible Learning",
    image: {
      src: "https://placehold.org/640x640",
      alt: "",
    },
    titleAs: "h2",
  },
  argTypes: {
    href: { control: "text", description: "Destination followed by the block" },
    title: { control: "text", description: "Card title" },
    linkText: { control: "text", description: "CTA label under the title" },
    image: { control: "object", description: "Background image src and alt" },
    titleAs: {
      control: "select",
      options: ["h1", "h2", "h3", "h4", "h5", "h6"],
      description: "Heading tag for the title; defaults to h2",
    },
  },
} satisfies Meta<typeof SiteHeaderImageCta>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Square image CTA block at the reference 246px width. */
export const Default: Story = {
  render: (args: SiteHeaderImageCtaProps) => (
    <div className="w-[15.375rem]">
      <SiteHeaderImageCta {...args} />
    </div>
  ),
};

/** Square image CTA block inside a menu grid cell. */
export const InGridCell: Story = {
  render: (args: SiteHeaderImageCtaProps) => (
    <div className="grid max-w-5xl grid-cols-4 gap-5 p-8">
      <div className="col-start-4">
        <SiteHeaderImageCta {...args} />
      </div>
    </div>
  ),
};
