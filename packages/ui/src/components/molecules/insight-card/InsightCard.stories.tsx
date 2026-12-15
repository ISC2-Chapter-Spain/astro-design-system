import type { Meta, StoryObj } from "@storybook/react-vite";
import { chapterMarkLogoSrc } from "../../../assets/brand/logo-src";
import { InsightCard, type InsightCardProps } from "./InsightCard";

/**
 * InsightCard shows one insight as a whole-card link.
 * The title, the date, the ISO value, the category, and the image come from the caller.
 */
const meta = {
  title: "molecules/InsightCard",
  component: InsightCard,
  tags: ["autodocs"],
  args: {
    href: "#insight",
    title: "Encuentro anual del capítulo en Madrid",
    imageSrc: chapterMarkLogoSrc,
    imageAlt: "Marca del capítulo",
    date: "4 de diciembre de 2026",
    dateTime: "2026-12-04",
  },
  argTypes: {
    href: { control: "text", description: "Destination of the whole card" },
    title: { control: "text", description: "Card title" },
    imageSrc: { control: "text", description: "Image slot source" },
    imageAlt: {
      control: "text",
      description: "Meaningful description, or empty for a decorative image",
    },
    date: {
      control: "text",
      description: "Formatted date shown to the reader",
    },
    dateTime: { control: "text", description: "Machine-readable ISO date" },
    category: {
      control: "text",
      description: "Optional type shown after the date",
    },
    separator: {
      control: "boolean",
      description: "Draws the top rule a stacked list shows on small screens",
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
        "date",
        "dateTime",
        "category",
        "separator",
      ],
    },
  },
} satisfies Meta<typeof InsightCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {};

function Gallery({ cards }: { cards: InsightCardProps[] }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
      {cards.map((card) => (
        <div key={card.href} className="w-full md:w-64">
          <InsightCard {...card} />
        </div>
      ))}
    </div>
  );
}

const defaultCard: InsightCardProps = {
  href: "#insight",
  title: "Encuentro anual del capítulo en Madrid",
  imageSrc: chapterMarkLogoSrc,
  imageAlt: "Marca del capítulo",
  date: "4 de diciembre de 2026",
  dateTime: "2026-12-04",
};

export const Default: Story = {
  render: () => <Gallery cards={[defaultCard]} />,
};

export const WithCategory: Story = {
  render: () => (
    <Gallery
      cards={[
        {
          ...defaultCard,
          category: "Artículo",
        },
      ]}
    />
  ),
};

export const DecorativeImage: Story = {
  render: () => (
    <Gallery
      cards={[
        {
          ...defaultCard,
          imageAlt: "",
        },
      ]}
    />
  ),
};

export const LongTitle: Story = {
  render: () => (
    <Gallery
      cards={[
        {
          ...defaultCard,
          title:
            "Qué cambia en el examen de certificación y cómo prepararlo con el capítulo este año",
        },
      ]}
    />
  ),
};

export const Separator: Story = {
  render: () => (
    <Gallery
      cards={[
        defaultCard,
        {
          ...defaultCard,
          href: "#second-insight",
          title: "Guía de estudio para el examen de certificación",
          date: "20 de noviembre de 2026",
          dateTime: "2026-11-20",
          category: "Noticia",
          separator: true,
        },
      ]}
    />
  ),
};
