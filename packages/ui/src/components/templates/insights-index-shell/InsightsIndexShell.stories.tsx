import type { Meta, StoryObj } from "@storybook/react-vite";
import { chapterMarkLogoSrc } from "../../../assets/brand/logo-src";
import type { InsightCardProps } from "../../molecules/insight-card";
import { InsightsIndexShell } from "./InsightsIndexShell";

const items: readonly InsightCardProps[] = [
  {
    href: "/ds/insights/encuentro-anual",
    title: "Crónica del encuentro anual del capítulo",
    imageSrc: chapterMarkLogoSrc,
    imageAlt: "Emblema del capítulo",
    date: "12 de marzo de 2026",
    dateTime: "2026-03-12",
    category: "Eventos",
  },
  {
    href: "/ds/insights/guia-certificacion",
    title: "Guía para preparar tu primera certificación",
    imageSrc: chapterMarkLogoSrc,
    imageAlt: "Emblema del capítulo",
    date: "28 de febrero de 2026",
    dateTime: "2026-02-28",
    category: "Certificación",
  },
  {
    href: "/ds/insights/nuevos-miembros",
    title: "Damos la bienvenida a doce nuevos miembros",
    imageSrc: chapterMarkLogoSrc,
    imageAlt: "Emblema del capítulo",
    date: "15 de enero de 2026",
    dateTime: "2026-01-15",
    category: "Capítulo",
  },
];

/**
 * InsightsIndexShell frames an article listing: title, optional intro, and one card per item.
 * The caller supplies every card value and the empty label.
 */
const meta = {
  title: "templates/InsightsIndexShell",
  component: InsightsIndexShell,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: { include: ["title", "intro", "emptyLabel"] },
  },
  args: {
    title: "Noticias del capítulo",
    intro: "Actividades, encuentros y guías para los miembros.",
    items,
    emptyLabel: "Todavía no hay noticias publicadas.",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Page title. Rendered once as the h1.",
    },
    intro: {
      control: "text",
      description: "Optional intro paragraph shown under the title.",
    },
    emptyLabel: {
      control: "text",
      description: "Text shown in place of the grid when the listing is empty.",
    },
    items: { table: { disable: true } },
    header: { table: { disable: true } },
    footer: { table: { disable: true } },
    className: { table: { disable: true } },
    id: { table: { disable: true } },
  },
} satisfies Meta<typeof InsightsIndexShell>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Listing with three cards in the house grid. */
export const Listing: Story = {};

/** Listing with no items, which renders the empty label and no grid. */
export const Empty: Story = {
  args: { items: [] },
};
