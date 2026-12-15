import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { SiteFooter } from "./SiteFooter";
import type { SiteFooterGroup, SiteFooterSocialLink } from "./types";

/**
 * Placeholder icon art. A consumer supplies the real brand icons; the footer only
 * positions them and names the link.
 */
function placeholderIcon(letter: string): string {
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">',
    '<rect width="24" height="24" rx="4" fill="white"/>',
    `<text x="12" y="17" font-family="sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="black">${letter}</text>`,
    "</svg>",
  ].join("");
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const spanishGroups: readonly SiteFooterGroup[] = [
  {
    label: "Capítulo",
    links: [
      { label: "Inicio", href: "#inicio" },
      { label: "Contacto", href: "#contacto" },
      { label: "Eventos", href: "#eventos" },
    ],
  },
  {
    label: "Comunidad",
    links: [
      { label: "Certificaciones", href: "#certificaciones" },
      { label: "Membresía", href: "#membresia" },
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
      { label: "Events", href: "#events" },
    ],
  },
  {
    label: "Community",
    links: [
      { label: "Certifications", href: "#certifications" },
      { label: "Membership", href: "#membership" },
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

const socialLinks: readonly SiteFooterSocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/94818701/",
    network: "linkedin",
  },
];

/** Playground knobs; link groups and the brand lockup stay fixed fixtures. */
type SiteFooterPlaygroundArgs = {
  label: string;
  legal: string;
  tagline: string;
};

/**
 * SiteFooter is the chapter footer: brand lockup, tagline, accordion link groups,
 * then the legal line, an optional sitemap and social icon links.
 *
 * Every label, destination and asset comes from the caller, so the story fixtures
 * are placeholder chapter copy. The band swaps the foreground and background tokens
 * for a dark surface, so the lockup is the on-dark variant.
 */
const meta = {
  title: "organisms/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs"],
  args: {
    label: "Pie",
    legal: "ISC2 Chapter Spain. Capítulo de España.",
    tagline: "Un mundo ciberseguro",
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
    tagline: {
      control: "text",
      description: "Statement next to the groups",
    },
  },
  parameters: {
    controls: {
      include: ["label", "legal", "tagline"],
    },
  },
} satisfies Meta<SiteFooterPlaygroundArgs>;

export default meta;

type Story = StoryObj<SiteFooterPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ label, legal, tagline }) => (
    <SiteFooter
      label={label}
      legal={legal}
      tagline={tagline}
      groups={spanishGroups}
      logoSrc={chapterSpainLockupOnDarkLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      logoHref="#inicio"
    />
  ),
};

/** Spanish chapter footer with every slot. */
export const Default: Story = {
  render: () => (
    <SiteFooter
      label="Pie"
      groups={spanishGroups}
      legal="ISC2 Chapter Spain. Capítulo de España."
      tagline="Un mundo ciberseguro"
      logoSrc={chapterSpainLockupOnDarkLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      logoHref="#inicio"
      sitemap={{ label: "Mapa del sitio", href: "#mapa" }}
      socialLinks={socialLinks}
    />
  ),
};

/** English chapter footer with the same slots. */
export const English: Story = {
  render: () => (
    <SiteFooter
      label="Footer"
      groups={englishGroups}
      legal="ISC2 Chapter Spain."
      tagline="A safe and secure cyber world"
      logoSrc={chapterSpainLockupOnDarkLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      logoHref="#home"
      sitemap={{ label: "Sitemap", href: "#sitemap" }}
      socialLinks={socialLinks}
    />
  ),
};

/** Caller-supplied art: a destination without a built-in glyph still renders its image. */
export const CallerSuppliedIcon: Story = {
  render: () => (
    <SiteFooter
      label="Pie"
      groups={spanishGroups}
      legal="ISC2 Chapter Spain. Capítulo de España."
      logoSrc={chapterSpainLockupOnDarkLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      logoHref="#inicio"
      socialLinks={[
        {
          label: "Partner",
          href: "#partner",
          iconSrc: placeholderIcon("p"),
        },
      ]}
    />
  ),
};

/** Required slots only: groups and the legal line, with no brand art or social links. */
export const RequiredSlotsOnly: Story = {
  render: () => (
    <SiteFooter
      label="Pie"
      groups={spanishGroups}
      legal="ISC2 Chapter Spain."
    />
  ),
};
