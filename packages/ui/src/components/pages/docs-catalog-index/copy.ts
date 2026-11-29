export type DocsCatalogIndexLocale = "es" | "en";

export type DocsCatalogIndexSection = {
  label: string;
  href: string;
};

export type DocsCatalogIndexCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  navLabel: string;
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  menuLabel: string;
  menuTitle: string;
  sidebarLabel: string;
  sections: readonly DocsCatalogIndexSection[];
  title: string;
  description: string;
  pagesLabel: string;
  demoBadge: string;
  demoTitle: string;
  demoText: string;
  demoHref: string;
  demoLinkLabel: string;
};

export const docsCatalogIndexCopy: Record<
  DocsCatalogIndexLocale,
  DocsCatalogIndexCopy
> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds",
    skipLabel: "Saltar al contenido",
    navLabel: "Principal",
    searchLabel: "Buscar",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Componentes",
    menuLabel: "Menú",
    menuTitle: "Catálogo",
    sidebarLabel: "Secciones",
    sections: [
      { label: "Índice", href: "#content" },
      { label: "Páginas", href: "#pages" },
    ],
    title: "Catálogo",
    description: "Índice del sistema de diseño.",
    pagesLabel: "Páginas",
    demoBadge: "Página",
    demoTitle: "Inicio",
    demoText: "La página de inicio del capítulo.",
    demoHref: "/ds/home",
    demoLinkLabel: "Abrir la demo",
  },
  en: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/en",
    skipLabel: "Skip to content",
    navLabel: "Main",
    searchLabel: "Search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Components",
    menuLabel: "Menu",
    menuTitle: "Catalog",
    sidebarLabel: "Sections",
    sections: [
      { label: "Index", href: "#content" },
      { label: "Pages", href: "#pages" },
    ],
    title: "Catalog",
    description: "Design system index.",
    pagesLabel: "Pages",
    demoBadge: "Page",
    demoTitle: "Home",
    demoText: "The chapter homepage.",
    demoHref: "/ds/home/en",
    demoLinkLabel: "Open the demo",
  },
};
