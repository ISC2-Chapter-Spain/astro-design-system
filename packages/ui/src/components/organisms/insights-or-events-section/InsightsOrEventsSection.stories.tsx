import type { Meta, StoryObj } from "@storybook/react-vite";
import type { BadgeVariant } from "../../atoms/badge";
import { badgeVariantNames } from "../../atoms/badge/types";
import { InsightsOrEventsSection } from "./InsightsOrEventsSection";
import type { InsightsOrEventsItem } from "./types";

const secondFixtureItem: InsightsOrEventsItem = {
  badge: "Artículo",
  title: "Guía de estudio",
  text: "Una guía para empezar.",
  href: "#guia",
  linkLabel: "Leer el artículo",
};

const englishItems: readonly InsightsOrEventsItem[] = [
  {
    badge: "Event",
    badgeVariant: "outline",
    title: "Chapter meeting in Madrid",
    text: "The chapter meets in Madrid.",
    href: "#meeting",
    linkLabel: "View the event",
  },
  {
    badge: "Article",
    title: "Study guide",
    text: "A guide to get started.",
    href: "#guide",
    linkLabel: "Read the article",
  },
];

/** Playground knobs; remaining cards stay a fixed fixture. */
type InsightsOrEventsSectionPlaygroundArgs = {
  title: string;
  firstBadge: string;
  firstBadgeVariant: BadgeVariant;
  firstCardTitle: string;
  firstCardText: string;
  firstHref: string;
  firstLinkLabel: string;
};

/**
 * InsightsOrEventsSection is a row of chapter insights or events.
 * The title and each teaser come from the caller.
 */
const meta = {
  title: "organisms/InsightsOrEventsSection",
  component: InsightsOrEventsSection,
  tags: ["autodocs"],
  args: {
    title: "Próximos",
    firstBadge: "Evento",
    firstBadgeVariant: "secondary",
    firstCardTitle: "Encuentro en Madrid",
    firstCardText: "El capítulo se reúne en Madrid.",
    firstHref: "#madrid",
    firstLinkLabel: "Ver el evento",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Section title",
    },
    firstBadge: {
      control: "text",
      description: "First card badge label",
    },
    firstBadgeVariant: {
      control: "select",
      options: [...badgeVariantNames],
      description: "First card badge style",
    },
    firstCardTitle: {
      control: "text",
      description: "First card title",
    },
    firstCardText: {
      control: "text",
      description: "First card supporting text",
    },
    firstHref: {
      control: "text",
      description: "First card link destination",
    },
    firstLinkLabel: {
      control: "text",
      description: "First card link text",
    },
  },
  parameters: {
    controls: {
      include: [
        "title",
        "firstBadge",
        "firstBadgeVariant",
        "firstCardTitle",
        "firstCardText",
        "firstHref",
        "firstLinkLabel",
      ],
    },
  },
} satisfies Meta<InsightsOrEventsSectionPlaygroundArgs>;

export default meta;

type Story = StoryObj<InsightsOrEventsSectionPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({
    title,
    firstBadge,
    firstBadgeVariant,
    firstCardTitle,
    firstCardText,
    firstHref,
    firstLinkLabel,
  }) => (
    <InsightsOrEventsSection
      title={title}
      items={[
        {
          badge: firstBadge,
          badgeVariant: firstBadgeVariant,
          title: firstCardTitle,
          text: firstCardText,
          href: firstHref,
          linkLabel: firstLinkLabel,
        },
        secondFixtureItem,
      ]}
    />
  ),
};

/** Spanish teasers for an event and an article. */
export const Default: Story = {
  render: () => (
    <InsightsOrEventsSection
      id="agenda"
      title="Próximos"
      items={[
        {
          badge: "Evento",
          title: "Encuentro en Madrid",
          text: "El capítulo se reúne en Madrid.",
          href: "#madrid",
          linkLabel: "Ver el evento",
        },
        secondFixtureItem,
      ]}
    />
  ),
};

/** English teasers with the same two kinds of card. */
export const English: Story = {
  render: () => (
    <InsightsOrEventsSection
      id="upcoming"
      title="Coming up"
      items={englishItems}
    />
  ),
};
