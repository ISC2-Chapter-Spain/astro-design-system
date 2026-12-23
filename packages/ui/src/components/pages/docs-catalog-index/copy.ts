import type { SearchGuidanceProps } from "../../molecules/search-guidance";
import type { SiteHeaderCurrencyOption } from "../../organisms/site-header";

export type DocsCatalogIndexLocale = "es" | "en";

export type DocsCatalogIndexSection = {
  label: string;
  href: string;
};

/** One header menu of the fixture: its trigger label, panel title and links. */
export type DocsCatalogIndexHeaderMenu = {
  id: string;
  label: string;
  title: string;
  links: readonly { label: string; href: string }[];
};

export type DocsCatalogIndexCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  navLabel: string;
  menus: readonly DocsCatalogIndexHeaderMenu[];
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  searchGuidance: SearchGuidanceProps;
  utilityCta: { label: string; href: string };
  showCart: boolean;
  currencyLabel: string;
  currency: string;
  currencyOptions: readonly SiteHeaderCurrencyOption[];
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
    menus: [
      {
        id: "page",
        label: "Catálogo",
        title: "Catálogo",
        links: [{ label: "Índice", href: "#content" }],
      },
    ],
    searchLabel: "Abrir búsqueda",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Componentes",
    searchGuidance: {
      tipsLabel: "Prueba lo siguiente",
      tips: [
        "Revisa la ortografía e inténtalo de nuevo.",
        "Busca términos más simples y cortos.",
        "Busca algo menos específico.",
      ],
      recommendedLabel: "ISC2 recomienda",
      recommended: [
        { label: "Formación en certificaciones ISC2", href: "#formacion" },
        { label: "Certificaciones ISC2", href: "#certificaciones" },
        { label: "Eventos y webinars de ISC2", href: "#eventos" },
      ],
      quickLabel: "Acceso rápido",
      quickLinks: [{ label: "Mis cursos", href: "#cursos" }],
    },
    utilityCta: { label: "Inscríbete al examen", href: "#register" },
    showCart: true,
    currencyLabel: "Moneda",
    currency: "usd",
    currencyOptions: [
      { value: "usd", label: "USD $" },
      { value: "eur", label: "EUR €" },
    ],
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
    menus: [
      {
        id: "page",
        label: "Catalog",
        title: "Catalog",
        links: [{ label: "Index", href: "#content" }],
      },
    ],
    searchLabel: "Open search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Components",
    searchGuidance: {
      tipsLabel: "Try the following",
      tips: [
        "Check your spelling and try again.",
        "Search for simpler, shorter terms.",
        "Search for something less specific.",
      ],
      recommendedLabel: "ISC2 recommends",
      recommended: [
        { label: "ISC2 Certification Training", href: "#training" },
        { label: "ISC2 Certifications", href: "#certifications" },
        { label: "ISC2 Events and Webinars", href: "#events" },
      ],
      quickLabel: "Quick access",
      quickLinks: [{ label: "My Courses", href: "#courses" }],
    },
    utilityCta: { label: "Register for exam", href: "#register" },
    showCart: true,
    currencyLabel: "Currency",
    currency: "usd",
    currencyOptions: [
      { value: "usd", label: "USD $" },
      { value: "eur", label: "EUR €" },
    ],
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
