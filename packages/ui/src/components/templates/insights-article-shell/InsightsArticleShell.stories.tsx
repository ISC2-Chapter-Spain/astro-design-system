import type { Meta, StoryObj } from "@storybook/react-vite";
import { chapterSpainLockupLogoSrc } from "../../../assets/brand/logo-src";
import { InsightsArticleShell } from "./InsightsArticleShell";

const body = (
  <>
    <h2>Preparar el examen</h2>
    <p>
      Un plan de estudio realista empieza por medir el tiempo disponible cada
      semana y repartirlo entre los dominios del examen.
    </p>
    <h3>Recursos recomendados</h3>
    <ul>
      <li>Guía oficial del programa de certificación.</li>
      <li>Sesiones de repaso con otros miembros del capítulo.</li>
    </ul>
  </>
);

/**
 * InsightsArticleShell frames a single article: category, title, prepared metadata,
 * optional cover, the body inside Prose and the previous/next navigation.
 */
const meta = {
  title: "templates/InsightsArticleShell",
  component: InsightsArticleShell,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: {
      include: [
        "title",
        "category",
        "author",
        "date",
        "readingTime",
        "navLabel",
      ],
    },
  },
  args: {
    title: "Cómo preparar tu primera certificación",
    category: "Certificación",
    author: "Ana Pérez",
    date: "28 de febrero de 2026",
    readingTime: "6 min de lectura",
    cover: {
      src: chapterSpainLockupLogoSrc,
      alt: "Logotipo del capítulo ISC2 España",
    },
    previous: {
      label: "Anterior: Crónica del encuentro anual",
      href: "/ds/insights/encuentro-anual",
    },
    next: {
      label: "Siguiente: Damos la bienvenida a doce nuevos miembros",
      href: "/ds/insights/nuevos-miembros",
    },
    navLabel: "Seguir leyendo",
    children: body,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Article title. Rendered once as the h1.",
    },
    category: {
      control: "text",
      description: "Optional category line shown above the title.",
    },
    author: {
      control: "text",
      description: "Optional prepared author string.",
    },
    date: {
      control: "text",
      description: "Optional prepared date string. The caller formats it.",
    },
    readingTime: {
      control: "text",
      description: "Optional prepared reading-time string.",
    },
    navLabel: {
      control: "text",
      description: "Accessible name of the previous/next navigation.",
    },
    cover: { table: { disable: true } },
    previous: { table: { disable: true } },
    next: { table: { disable: true } },
    children: { table: { disable: true } },
    header: { table: { disable: true } },
    footer: { table: { disable: true } },
    className: { table: { disable: true } },
    id: { table: { disable: true } },
  },
} satisfies Meta<typeof InsightsArticleShell>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Article with cover, metadata row and both neighbouring entries. */
export const Article: Story = {};

/** Article with no cover: no figure and no placeholder box. */
export const WithoutCover: Story = {
  args: { cover: undefined },
};

/** Article with no neighbouring entries: no navigation. */
export const WithoutNavigation: Story = {
  args: { previous: undefined, next: undefined, navLabel: undefined },
};
