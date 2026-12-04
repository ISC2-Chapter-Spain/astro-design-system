import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFooter } from "./SiteFooter";
import type { SiteFooterGroup } from "./types";

const spanishGroups: readonly SiteFooterGroup[] = [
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

const englishGroups: readonly SiteFooterGroup[] = [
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

/** Playground knobs; link groups stay a fixed fixture. */
type SiteFooterPlaygroundArgs = {
  label: string;
  legal: string;
};

/**
 * SiteFooter is the chapter footer: named link groups and a legal line.
 * Every label comes from the caller.
 */
const meta = {
  title: "organisms/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs"],
  args: {
    label: "Pie",
    legal: "Capítulo de España",
  },
  argTypes: {
    label: {
      control: "text",
      description: "Accessible name of the footer",
    },
    legal: {
      control: "text",
      description: "Legal line under the groups",
    },
  },
  parameters: {
    controls: {
      include: ["label", "legal"],
    },
  },
} satisfies Meta<SiteFooterPlaygroundArgs>;

export default meta;

type Story = StoryObj<SiteFooterPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ label, legal }) => (
    <SiteFooter label={label} legal={legal} groups={spanishGroups} />
  ),
};

/** Spanish chapter footer. */
export const Default: Story = {
  render: () => (
    <SiteFooter label="Pie" groups={spanishGroups} legal="Capítulo de España" />
  ),
};

/** English chapter footer with the same groups. */
export const English: Story = {
  render: () => (
    <SiteFooter
      label="Footer"
      groups={englishGroups}
      legal="ISC2 Chapter Spain"
    />
  ),
};
