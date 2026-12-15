import type { Meta, StoryObj } from "@storybook/react-vite";
import { chapterMarkLogoSrc } from "../../../assets/brand/logo-src";
import { badgeVariantNames } from "../../atoms/badge/types";
import { EventCard } from "./EventCard";
import type { EventCardProps } from "./types";

/**
 * EventCard shows one event as a whole-card link with a positioned image,
 * a badge, a clamped title, and labelled detail rows.
 */
const meta = {
  title: "molecules/EventCard",
  component: EventCard,
  tags: ["autodocs"],
  args: {
    href: "#event",
    title: "Security Congress 2027",
    imageSrc: chapterMarkLogoSrc,
    imageAlt: "Marca del capítulo",
    badgeLabel: "Evento",
    details: [
      { label: "Ubicación del evento", value: "Por confirmar" },
      { label: "Fecha", value: "11 - 13 de octubre de 2027" },
    ],
  },
  argTypes: {
    href: { control: "text", description: "Destination of the whole card" },
    title: { control: "text", description: "Card title" },
    imageSrc: { control: "text", description: "Image slot source" },
    imageAlt: {
      control: "text",
      description: "Meaningful description, or empty for a decorative image",
    },
    badgeLabel: {
      control: "text",
      description: "Badge label pinned to the top-left corner",
    },
    badgeVariant: {
      control: "select",
      options: [...badgeVariantNames],
      description: "Badge variant",
    },
    details: {
      control: "object",
      description: "Labelled detail rows under the title",
    },
    external: {
      control: "boolean",
      description: "Opens the link in a new tab with a safe rel",
    },
    headingLevel: {
      control: "select",
      options: [1, 2, 3, 4, 5, 6],
      description: "Heading tag for the title, or empty for no heading",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "href",
        "title",
        "imageSrc",
        "imageAlt",
        "badgeLabel",
        "badgeVariant",
        "details",
        "external",
        "headingLevel",
      ],
    },
  },
} satisfies Meta<typeof EventCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {};

function Gallery({ cards }: { cards: EventCardProps[] }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start">
      {cards.map((card) => (
        <div key={card.href} className="w-full md:w-80">
          <EventCard {...card} />
        </div>
      ))}
    </div>
  );
}

const defaultCard: EventCardProps = {
  href: "#event",
  title: "Security Congress 2027",
  imageSrc: chapterMarkLogoSrc,
  imageAlt: "Marca del capítulo",
  badgeLabel: "Evento",
  details: [
    { label: "Ubicación del evento", value: "Por confirmar" },
    { label: "Fecha", value: "11 - 13 de octubre de 2027" },
  ],
};

export const Default: Story = {
  render: () => <Gallery cards={[defaultCard]} />,
};

export const LongTitle: Story = {
  render: () => (
    <Gallery
      cards={[
        {
          ...defaultCard,
          title:
            "Security Congress 2027 y la preparación de certificaciones para miembros del capítulo",
        },
      ]}
    />
  ),
};

export const ThreeDetailRows: Story = {
  render: () => (
    <Gallery
      cards={[
        {
          ...defaultCard,
          details: [
            ...defaultCard.details,
            { label: "Formato", value: "Presencial" },
          ],
        },
      ]}
    />
  ),
};

export const ExternalLink: Story = {
  render: () => (
    <Gallery
      cards={[
        {
          ...defaultCard,
          href: "https://cvent.me/example",
          external: true,
        },
      ]}
    />
  ),
};
