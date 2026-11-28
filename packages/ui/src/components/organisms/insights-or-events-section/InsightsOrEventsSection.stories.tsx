import type { Meta, StoryObj } from "@storybook/react-vite";
import { InsightsOrEventsSection } from "./InsightsOrEventsSection";

/**
 * InsightsOrEventsSection is a row of chapter insights or events.
 * The title and each teaser come from the caller.
 */
const meta = {
  title: "organisms/InsightsOrEventsSection",
  component: InsightsOrEventsSection,
  tags: ["autodocs"],
} satisfies Meta<typeof InsightsOrEventsSection>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish teasers for an event and an article. */
export const Default: Story = {
  args: {
    id: "agenda",
    title: "Próximos",
    items: [
      {
        badge: "Evento",
        title: "Encuentro en Madrid",
        text: "El capítulo se reúne en Madrid.",
        href: "#madrid",
        linkLabel: "Ver el evento",
      },
      {
        badge: "Artículo",
        title: "Guía de estudio",
        text: "Una guía para empezar.",
        href: "#guia",
        linkLabel: "Leer el artículo",
      },
    ],
  },
};

/** English teasers with the same two kinds of card. */
export const English: Story = {
  args: {
    id: "upcoming",
    title: "Coming up",
    items: [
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
    ],
  },
};
