import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContentCard } from "./ContentCard";

/**
 * ContentCard shows one insight or event.
 * The badge, the title, the text, and the link come from the caller.
 */
const meta = {
  title: "molecules/ContentCard",
  component: ContentCard,
  tags: ["autodocs"],
} satisfies Meta<typeof ContentCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish copy for a chapter event. */
export const Default: Story = {
  args: {
    badge: "Evento",
    title: "Encuentro en Madrid",
    text: "El capítulo se reúne en Madrid.",
    href: "#madrid",
    linkLabel: "Ver el evento",
  },
};

/** English copy, with an outline badge. */
export const English: Story = {
  args: {
    badge: "Event",
    badgeVariant: "outline",
    title: "Chapter meeting in Madrid",
    text: "The chapter meets in Madrid.",
    href: "#meeting",
    linkLabel: "View the event",
  },
};
