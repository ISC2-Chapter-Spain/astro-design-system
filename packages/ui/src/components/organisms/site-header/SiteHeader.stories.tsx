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
 * SiteHeader is the chapter header: an inset floating card holding the brand
 * lockup, the navigation row, and the right-hand controls. Search is the
 * magnifier that opens the `SiteSearchForm` panel at every width; the menu
 * toggle appears below `md`, where the navigation row is hidden. The default
 * card is absolute and floats over the page, so the surrounding page reserves a
 * top offset; `sticky` keeps the card in flow and sticks it to the viewport.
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
    <div className="relative pt-28">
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

/** Sticky card: stays in flow, so the page needs no top offset. Scroll to see it stick. */
export const Sticky: Story = {
  render: () => (
    <div className="flex min-h-screen flex-col gap-4 p-4 text-sm text-foreground">
      <SiteHeader
        sticky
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
        searchCloseLabel="Cerrar búsqueda"
        menuLabel="Abrir menú"
        menuTitle="Capítulo"
      />
      <main id="contenido" className="flex flex-col gap-4">
        {Array.from({ length: 40 }, (_, index) => (
          <p key={index}>Bloque de contenido {index + 1}</p>
        ))}
      </main>
    </div>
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
