import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteHeaderMenu } from "./SiteHeaderMenu";
import type { SiteHeaderMenuColumn } from "./types";

/**
 * The reference "About ISC2" panel: a title, three link columns and one
 * column with no heading. Fixture only; nothing here is a default in source.
 */
const aboutIsc2Columns: readonly SiteHeaderMenuColumn[] = [
  {
    heading: "Our Association",
    items: [
      { label: "Who We Are", href: "/about" },
      { label: "Association Governance", href: "/about/governance" },
      { label: "Board of Directors", href: "/about/board-of-directors" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Advisory Councils", href: "/about/advisory-council" },
    ],
  },
  {
    items: [
      { label: "ISC2 Insights", href: "/isc2insights" },
      { label: "Advocacy", href: "/about/advocacy" },
      { label: "Press Center", href: "/Insights/press-center" },
      {
        label: "Recognition and Honors",
        href: "/about/accreditation-recognition-and-endorsement",
      },
      { label: "Careers", href: "/job-opportunities" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    heading: "Programs",
    items: [
      { label: "Workforce Research", href: "/research" },
      {
        label: "Standards Development Group",
        href: "/standards-development",
      },
      {
        label: "Center for Cyber Safety and Education",
        href: "https://www.iamcybersafe.org/",
        external: true,
      },
      { label: "Inclusive Workforce Sustainability", href: "/inclusion" },
      {
        label: "Cybersecurity Scholarships",
        href: "https://www.iamcybersafe.org/s/scholarships",
        external: true,
      },
      { label: "Global Achievement Awards", href: "/about/award-programs" },
    ],
  },
];

/**
 * SiteHeaderMenu is the grouped desktop panel of a navigation item: the panel
 * title in the first grid cell and one cell per link column.
 */
const meta = {
  title: "molecules/SiteHeaderMenu",
  component: SiteHeaderMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof SiteHeaderMenu>;

export default meta;

type Story = StoryObj<typeof SiteHeaderMenu>;

/** The reference About ISC2 panel at the panel's own width. */
export const AboutIsc2: Story = {
  render: () => (
    <div className="w-max max-w-full rounded-md border border-border bg-popover text-popover-foreground shadow-md">
      <SiteHeaderMenu title="About ISC2" columns={aboutIsc2Columns} />
    </div>
  ),
};

/** The same panel inside a narrow viewport, where the grid stacks. */
export const Narrow: Story = {
  render: () => (
    <div className="w-full max-w-[23.4375rem] rounded-md border border-border bg-popover text-popover-foreground shadow-md">
      <SiteHeaderMenu title="About ISC2" columns={aboutIsc2Columns} />
    </div>
  ),
};
