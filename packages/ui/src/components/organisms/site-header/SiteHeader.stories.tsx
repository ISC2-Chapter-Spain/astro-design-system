import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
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
];

/** Playground knobs; navigation items stay a fixed fixture. */
type SiteHeaderPlaygroundArgs = {
  homeHref: string;
  skipHref: string;
  wordmark: string;
  skipLabel: string;
  navLabel: string;
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  menuLabel: string;
  menuTitle: string;
};

/**
 * SiteHeader is the chapter header: wordmark, navigation, search, and a mobile menu.
 * Every label comes from the caller.
 */
const meta = {
  title: "organisms/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  args: {
    homeHref: "#inicio",
    wordmark: "ISC2 Chapter Spain",
    skipLabel: "Saltar al contenido",
    skipHref: "#contenido",
    navLabel: "Principal",
    searchLabel: "Buscar",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Certificaciones",
    menuLabel: "Menú",
    menuTitle: "Capítulo",
  },
  argTypes: {
    homeHref: {
      control: "text",
      description: "Home destination for the wordmark",
    },
    skipHref: {
      control: "text",
      description: "Target of the skip link, including the hash",
    },
    wordmark: {
      control: "text",
      description: "Chapter name shown as the wordmark",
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
    menuLabel: {
      control: "text",
      description: "Mobile menu button text",
    },
    menuTitle: {
      control: "text",
      description: "Title of the mobile panel",
    },
  },
  parameters: {
    controls: {
      include: [
        "homeHref",
        "skipHref",
        "wordmark",
        "skipLabel",
        "navLabel",
        "searchLabel",
        "searchSubmitLabel",
        "searchPlaceholder",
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
  render: ({ searchPlaceholder, ...args }) => (
    <SiteHeader
      {...args}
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

/** Spanish chapter header. Search prints the query under the header. */
export const Default: Story = {
  render: () => (
    <HeaderDemo
      homeHref="#inicio"
      wordmark="ISC2 Chapter Spain"
      skipLabel="Saltar al contenido"
      skipHref="#contenido"
      navLabel="Principal"
      items={spanishItems}
      searchLabel="Buscar"
      searchSubmitLabel="Buscar"
      searchPlaceholder="Certificaciones"
      menuLabel="Menú"
      menuTitle="Capítulo"
    />
  ),
};

/** English chapter header with the same destinations. */
export const English: Story = {
  render: () => (
    <HeaderDemo
      homeHref="#home"
      wordmark="ISC2 Chapter Spain"
      skipLabel="Skip to content"
      skipHref="#content"
      navLabel="Main"
      items={englishItems}
      searchLabel="Search"
      searchSubmitLabel="Search"
      searchPlaceholder="Certifications"
      menuLabel="Menu"
      menuTitle="Chapter"
    />
  ),
};
