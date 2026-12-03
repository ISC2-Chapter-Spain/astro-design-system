import type { Meta, StoryObj } from "@storybook/react-vite";
import { badgeVariantNames } from "../../atoms/badge/types";
import { ContentCard } from "./ContentCard";

/**
 * ContentCard shows one insight or event.
 * The badge, the title, the text, and the link come from the caller.
 */
const meta = {
  title: "molecules/ContentCard",
  component: ContentCard,
  tags: ["autodocs"],
  args: {
    badge: "Evento",
    badgeVariant: "secondary",
    title: "Encuentro en Madrid",
    text: "El capítulo se reúne en Madrid.",
    href: "#madrid",
    linkLabel: "Ver el evento",
  },
  argTypes: {
    badge: {
      control: "text",
      description: "Short category label",
    },
    badgeVariant: {
      control: "select",
      options: [...badgeVariantNames],
      description: "Badge style",
    },
    title: {
      control: "text",
      description: "Heading text",
    },
    text: {
      control: "text",
      description: "Supporting text",
    },
    href: {
      control: "text",
      description: "Link destination",
    },
    linkLabel: {
      control: "text",
      description: "Link text",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: ["badge", "badgeVariant", "title", "text", "href", "linkLabel"],
    },
  },
} satisfies Meta<typeof ContentCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {};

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
