import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFooter } from "./SiteFooter";

/**
 * SiteFooter is the chapter footer: named link groups and a legal line.
 * Every label comes from the caller.
 */
const meta = {
  title: "organisms/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs"],
} satisfies Meta<typeof SiteFooter>;

export default meta;

type Story = StoryObj<typeof meta>;

const spanishGroups = [
  {
    label: "Capítulo",
    links: [
      { label: "Inicio", href: "#inicio" },
      { label: "Contacto", href: "#contacto" },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Privacidad", href: "#privacidad" },
      { label: "Aviso legal", href: "#aviso" },
    ],
  },
];

const englishGroups = [
  {
    label: "Chapter",
    links: [
      { label: "Home", href: "#home" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    label: "Policies",
    links: [
      { label: "Privacy", href: "#privacy" },
      { label: "Legal notice", href: "#legal" },
    ],
  },
];

/** Spanish chapter footer. */
export const Default: Story = {
  args: {
    label: "Pie",
    groups: spanishGroups,
    legal: "Capítulo de España",
  },
};

/** English chapter footer with the same groups. */
export const English: Story = {
  args: {
    label: "Footer",
    groups: englishGroups,
    legal: "ISC2 Chapter Spain",
  },
};
