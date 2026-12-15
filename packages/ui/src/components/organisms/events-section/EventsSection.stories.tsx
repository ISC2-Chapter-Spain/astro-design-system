import type { Meta, StoryObj } from "@storybook/react-vite";
import type { EventCardProps } from "../../molecules/event-card";
import { EventsSection } from "./EventsSection";
import type { EventsSectionCategory } from "./types";

const madridEvent: EventCardProps = {
  href: "#madrid-event",
  title: "Encuentro anual del capítulo en Madrid",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Madrid",
  imageAlt: "Miembros del capítulo en el encuentro anual",
  badgeLabel: "Presencial",
  details: [
    { label: "Fecha", value: "4 de diciembre de 2026" },
    { label: "Lugar", value: "Madrid" },
  ],
};

const onlineEvent: EventCardProps = {
  href: "#online-event",
  title: "Briefing de seguridad en línea",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Online",
  imageAlt: "Ponente presentando un briefing de seguridad remoto",
  badgeLabel: "Virtual",
  details: [
    { label: "Fecha", value: "18 de diciembre de 2026" },
    { label: "Lugar", value: "En línea" },
  ],
};

const fiveCategories: readonly EventsSectionCategory[] = [
  {
    id: "in-person",
    label: "In-Person Events",
    items: [madridEvent, onlineEvent],
  },
  { id: "virtual", label: "Virtual Events", items: [onlineEvent] },
  { id: "partner", label: "Partner Events", items: [] },
  { id: "webinars", label: "Webinars", items: [onlineEvent] },
  { id: "all", label: "Explore All", items: [madridEvent] },
];

const oneCategory: readonly EventsSectionCategory[] = [
  { id: "in-person", label: "In-Person Events", items: [madridEvent] },
];

const emptyCategory: readonly EventsSectionCategory[] = [
  { id: "partner", label: "Partner Events", items: [] },
];

const meta = {
  title: "organisms/EventsSection",
  component: EventsSection,
  args: {
    categories: fiveCategories,
    emptyMessage: "No hay eventos en esta categoría.",
  },
  argTypes: {
    categories: { table: { disable: true } },
    defaultCategory: {
      control: "text",
      description: "Category id selected on first render.",
    },
    emptyMessage: {
      control: "text",
      description: "Caller-supplied empty-category message.",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: { include: ["defaultCategory", "emptyMessage"] },
  },
} satisfies Meta<typeof EventsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <EventsSection {...args} />,
};

export const FiveCategories: Story = {
  args: { categories: fiveCategories },
  render: (args) => <EventsSection {...args} />,
};

export const OneCategory: Story = {
  args: { categories: oneCategory, defaultCategory: "in-person" },
  render: (args) => <EventsSection {...args} />,
};

export const EmptyCategory: Story = {
  args: { categories: emptyCategory, defaultCategory: "partner" },
  render: (args) => <EventsSection {...args} />,
};
