import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { SiteHeader, type SiteHeaderProps } from "./SiteHeader";
import type { SiteHeaderItem } from "./types";

const spanishItems: readonly SiteHeaderItem[] = [
  { label: "Inicio", href: "#inicio" },
  {
    label: "Eventos",
    items: [
      { label: "Próximos", href: "#proximos" },
      { label: "Archivo", href: "#archivo" },
    ],
  },
  { label: "Contacto", href: "#contacto" },
];

const englishItems: readonly SiteHeaderItem[] = [
  { label: "Home", href: "#home" },
  {
    label: "Events",
    items: [
      { label: "Upcoming", href: "#upcoming" },
      { label: "Archive", href: "#archive" },
    ],
  },
  { label: "Contact", href: "#contact" },
];

/** Playground knobs; navigation items stay a fixed fixture. */
type SiteHeaderPlaygroundArgs = {
  homeHref: string;
  skipHref: string;
  logoSrc: string;
  logoAlt: string;
  wordmark: string;
  skipLabel: string;
  navLabel: string;
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  searchTriggerLabel: string;
  menuLabel: string;
  menuTitle: string;
};

/**
 * SiteHeader is the chapter header: the brand lockup, the navigation row, and the
 * search. On narrow viewports the search field and the navigation row give way to
 * an icon search control and an icon menu toggle; use the Storybook viewport
 * toolbar to see them.
 * The logo source, every label, and every destination come from the caller.
 */
const meta = {
  title: "organisms/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  args: {
    homeHref: "#inicio",
    logoSrc: chapterSpainLockupLogoSrc,
    logoAlt: chapterSpainLogoAlt,
    wordmark: chapterSpainLogoAlt,
    skipLabel: "Saltar al contenido",
    skipHref: "#contenido",
    navLabel: "Principal",
    searchLabel: "Buscar",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Certificaciones",
    searchTriggerLabel: "Abrir búsqueda",
    menuLabel: "Abrir menú",
    menuTitle: "Capítulo",
  },
  argTypes: {
    homeHref: {
      control: "text",
      description: "Home destination for the brand lockup",
    },
    skipHref: {
      control: "text",
      description: "Target of the skip link, including the hash",
    },
    logoSrc: {
      control: "text",
      description: "Logo image source (empty falls back to the wordmark)",
    },
    logoAlt: {
      control: "text",
      description: "Logo alt text (empty makes the logo decorative)",
    },
    wordmark: {
      control: "text",
      description: "Chapter name used when no logo source is set",
    },
    skipLabel: {
      control: "text",
      description: "Skip link text",
    },
    navLabel: {
      control: "text",
      description: "Accessible name of the navigation",
    },
    searchLabel: {
      control: "text",
      description: "Accessible name of the search field",
    },
    searchSubmitLabel: {
      control: "text",
      description: "Search submit text",
    },
    searchPlaceholder: {
      control: "text",
      description: "Search placeholder (empty hides it)",
    },
    searchTriggerLabel: {
      control: "text",
      description: "Accessible name of the narrow-viewport search icon",
    },
    menuLabel: {
      control: "text",
      description: "Accessible name of the narrow-viewport menu icon",
    },
    menuTitle: {
      control: "text",
      description: "Title of the narrow-viewport menu panel",
    },
  },
  parameters: {
    controls: {
      include: [
        "homeHref",
        "skipHref",
        "logoSrc",
        "logoAlt",
        "wordmark",
        "skipLabel",
        "navLabel",
        "searchLabel",
        "searchSubmitLabel",
        "searchPlaceholder",
        "searchTriggerLabel",
        "menuLabel",
        "menuTitle",
      ],
    },
  },
} satisfies Meta<SiteHeaderPlaygroundArgs>;

export default meta;

type Story = StoryObj<SiteHeaderPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ searchPlaceholder, logoSrc, logoAlt, ...args }) => (
    <SiteHeader
      {...args}
      logoSrc={logoSrc || undefined}
      logoAlt={logoAlt || undefined}
      searchPlaceholder={searchPlaceholder || undefined}
      items={spanishItems}
    />
  ),
};

function HeaderDemo(props: SiteHeaderProps) {
  const [query, setQuery] = useState("");
  const mainId = props.skipHref.replace("#", "");
  return (
    <div>
      <SiteHeader
        {...props}
        onSearch={(next) => {
          setQuery(next);
        }}
      />
      <main id={mainId} className="p-4 text-sm text-foreground">
        {query}
      </main>
    </div>
  );
}

/** Spanish chapter header with the chapter lockup. Search prints the query. */
export const Default: Story = {
  render: () => (
    <HeaderDemo
      homeHref="#inicio"
      logoSrc={chapterSpainLockupLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      skipLabel="Saltar al contenido"
      skipHref="#contenido"
      navLabel="Principal"
      items={spanishItems}
      searchLabel="Buscar"
      searchSubmitLabel="Buscar"
      searchPlaceholder="Certificaciones"
      searchTriggerLabel="Abrir búsqueda"
      menuLabel="Abrir menú"
      menuTitle="Capítulo"
    />
  ),
};

/** English chapter header with the same destinations. */
export const English: Story = {
  render: () => (
    <HeaderDemo
      homeHref="#home"
      logoSrc={chapterSpainLockupLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      skipLabel="Skip to content"
      skipHref="#content"
      navLabel="Main"
      items={englishItems}
      searchLabel="Search"
      searchSubmitLabel="Search"
      searchPlaceholder="Certifications"
      searchTriggerLabel="Open search"
      menuLabel="Open menu"
      menuTitle="Chapter"
    />
  ),
};

/** The wordmark fallback: the same header without a logo source. */
export const WordmarkFallback: Story = {
  render: () => (
    <SiteHeader
      homeHref="#inicio"
      wordmark={chapterSpainLogoAlt}
      skipLabel="Saltar al contenido"
      skipHref="#contenido"
      navLabel="Principal"
      items={spanishItems}
      searchLabel="Buscar"
      searchSubmitLabel="Buscar"
      searchTriggerLabel="Abrir búsqueda"
      menuLabel="Abrir menú"
      menuTitle="Capítulo"
    />
  ),
};
