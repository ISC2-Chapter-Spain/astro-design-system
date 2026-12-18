import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchGuidance } from "./SearchGuidance";
import type { SearchGuidanceLink } from "./types";

const referenceRecommended: readonly SearchGuidanceLink[] = [
  { label: "ISC2 Certification Training", href: "/training" },
  { label: "ISC2 Certifications", href: "/certifications" },
  {
    label: "ISC2 Events and Webinars",
    href: "/professional-development/events",
  },
];

const referenceQuickLinks: readonly SearchGuidanceLink[] = [
  { label: "My Courses", href: "/Dashboard/Courses-Exams" },
];

/**
 * The reference empty-results guidance, in English. Fixture only; nothing here
 * is a default in source.
 */
const referenceTips: readonly string[] = [
  "Check your spelling and try again.",
  "Search for simpler, shorter terms.",
  "Search for something less specific.",
];

/**
 * SearchGuidance is the guidance row of an opened search panel: tips,
 * recommended destinations and quick access links, each a labelled region.
 */
const meta = {
  title: "molecules/SearchGuidance",
  component: SearchGuidance,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    tipsLabel: { control: "text" },
    recommendedLabel: { control: "text" },
    quickLabel: { control: "text" },
  },
} satisfies Meta<typeof SearchGuidance>;

export default meta;

type Story = StoryObj<typeof SearchGuidance>;

/** The reference guidance row inside a panel surface at full width. */
export const Reference: Story = {
  args: {
    tipsLabel: "Try The Following",
    tips: referenceTips,
    recommendedLabel: "ISC2 Recommends",
    recommended: referenceRecommended,
    quickLabel: "Quick Access",
    quickLinks: referenceQuickLinks,
  },
  render: (args) => (
    <div className="bg-background text-foreground">
      <SearchGuidance {...args} />
    </div>
  ),
};

/** The same row bound to a narrow viewport width, where the groups stack. */
export const Narrow: Story = {
  args: Reference.args,
  render: (args) => (
    <div className="w-full max-w-[23.4375rem] bg-background text-foreground">
      <SearchGuidance {...args} />
    </div>
  ),
};
