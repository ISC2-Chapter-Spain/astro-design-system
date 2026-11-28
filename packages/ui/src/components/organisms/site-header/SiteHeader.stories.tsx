import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SiteHeader, type SiteHeaderProps } from "./SiteHeader";

/**
 * SiteHeader is the chapter header: wordmark, navigation, search, and a mobile menu.
 * Every label comes from the caller.
 */
const meta = {
  title: "organisms/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
} satisfies Meta<typeof SiteHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

const spanishItems = [
  { label: "Inicio", href: "#inicio" },
  {
    label: "Eventos",
    items: [
      { label: "Próximos", href: "#proximos" },
      { label: "Archivo", href: "#archivo" },
    ],
  },
];

const englishItems = [
  { label: "Home", href: "#home" },
  {
    label: "Events",
    items: [
      { label: "Upcoming", href: "#upcoming" },
      { label: "Archive", href: "#archive" },
    ],
  },
];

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
  args: {
    homeHref: "#inicio",
    wordmark: "ISC2 Chapter Spain",
    skipLabel: "Saltar al contenido",
    skipHref: "#contenido",
    navLabel: "Principal",
    items: spanishItems,
    searchLabel: "Buscar",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Certificaciones",
    menuLabel: "Menú",
    menuTitle: "Capítulo",
  },
  render: (args) => <HeaderDemo {...args} />,
};

/** English chapter header with the same destinations. */
export const English: Story = {
  args: {
    homeHref: "#home",
    wordmark: "ISC2 Chapter Spain",
    skipLabel: "Skip to content",
    skipHref: "#content",
    navLabel: "Main",
    items: englishItems,
    searchLabel: "Search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Certifications",
    menuLabel: "Menu",
    menuTitle: "Chapter",
  },
  render: (args) => <HeaderDemo {...args} />,
};
