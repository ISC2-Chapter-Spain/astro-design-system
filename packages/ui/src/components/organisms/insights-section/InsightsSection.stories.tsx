import type { Meta, StoryObj } from "@storybook/react-vite";
import type { InsightCardProps } from "../../molecules/insight-card";
import { InsightsSection } from "./InsightsSection";

const firstInsight: InsightCardProps = {
  href: "#insight-one",
  title: "Chapter annual meeting in Madrid",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Insight+1",
  imageAlt: "Chapter members at the annual meeting",
  date: "December 4, 2026",
  dateTime: "2026-12-04",
  category: "Event",
};

const secondInsight: InsightCardProps = {
  href: "#insight-two",
  title: "Study guide for the certification exam",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Insight+2",
  imageAlt: "",
  date: "November 12, 2026",
  dateTime: "2026-11-12",
  category: "Article",
};

const thirdInsight: InsightCardProps = {
  href: "#insight-three",
  title: "Mentoring programme for new members",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Insight+3",
  imageAlt: "Two chapter members talking during a mentoring session",
  date: "October 28, 2026",
  dateTime: "2026-10-28",
  category: "News",
};

const threeInsights = [firstInsight, secondInsight, thirdInsight];

/** Playground knobs; remaining cards stay a fixed fixture. */
type InsightsSectionPlaygroundArgs = {
  title: string;
  ctaLabel: string;
  ctaHref: string;
  firstTitle: string;
  firstDate: string;
  firstCategory: string;
  firstHref: string;
};

/**
 * InsightsSection is a titled section of insights rendered as a responsive grid.
 * The title, optional header action, and every card value come from the caller.
 */
const meta = {
  title: "organisms/InsightsSection",
  component: InsightsSection,
  tags: ["autodocs"],
  args: {
    title: "Featured Insights",
    ctaLabel: "Read ISC2 Insights",
    ctaHref: "/isc2insights",
    firstTitle: "Chapter annual meeting in Madrid",
    firstDate: "December 4, 2026",
    firstCategory: "Event",
    firstHref: "#insight-one",
  },
  argTypes: {
    title: { control: "text", description: "Section title" },
    ctaLabel: { control: "text", description: "Optional header action text" },
    ctaHref: {
      control: "text",
      description: "Optional header action destination",
    },
    firstTitle: { control: "text", description: "First card title" },
    firstDate: { control: "text", description: "First card formatted date" },
    firstCategory: { control: "text", description: "First card category" },
    firstHref: { control: "text", description: "First card destination" },
  },
  parameters: {
    controls: {
      include: [
        "title",
        "ctaLabel",
        "ctaHref",
        "firstTitle",
        "firstDate",
        "firstCategory",
        "firstHref",
      ],
    },
  },
} satisfies Meta<InsightsSectionPlaygroundArgs>;

export default meta;

type Story = StoryObj<InsightsSectionPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({
    title,
    ctaLabel,
    ctaHref,
    firstTitle,
    firstDate,
    firstCategory,
    firstHref,
  }) => (
    <InsightsSection
      title={title}
      ctaLabel={ctaLabel}
      ctaHref={ctaHref}
      items={[
        {
          ...firstInsight,
          title: firstTitle,
          date: firstDate,
          category: firstCategory,
          href: firstHref,
        },
        secondInsight,
        thirdInsight,
      ]}
    />
  ),
};

/** Three items with the official header copy and action. */
export const ThreeItems: Story = {
  args: {
    title: "Featured Insights",
    ctaLabel: "Read ISC2 Insights",
    ctaHref: "/isc2insights",
  },
  render: (args) => (
    <InsightsSection
      title={args.title}
      ctaLabel={args.ctaLabel}
      ctaHref={args.ctaHref}
      items={threeInsights}
    />
  ),
};

/** Two items in the same three-column grid. */
export const TwoItems: Story = {
  args: {
    title: "Events Related Insights",
    ctaLabel: "Read ISC2 Insights",
    ctaHref: "/isc2insights",
  },
  render: (args) => (
    <InsightsSection
      title={args.title}
      ctaLabel={args.ctaLabel}
      ctaHref={args.ctaHref}
      items={[firstInsight, secondInsight]}
    />
  ),
};

/** The title alone when no header action is supplied. */
export const NoAction: Story = {
  args: {
    title: "Featured Insights",
  },
  argTypes: {
    ctaLabel: { table: { disable: true } },
    ctaHref: { table: { disable: true } },
  },
  render: ({ title }) => (
    <InsightsSection title={title} items={threeInsights} />
  ),
};
