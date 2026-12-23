import type { SearchGuidanceProps } from "../../molecules/search-guidance";
import type {
  SiteFooterGroup,
  SiteFooterSocialLink,
} from "../../organisms/site-footer";
import type { SiteHeaderCurrencyOption } from "../../organisms/site-header";

export type InsightsIndexDemoLocale = "es" | "en";

/** One article teaser. The card renders these fields as it ships today. */
export type InsightsIndexDemoArticle = {
  /** Destination of the teaser. */
  href: string;
  /** Article title. */
  title: string;
  /** Cover description for the reader. */
  imageAlt: string;
  /** Formatted date shown to the reader. */
  date: string;
  /** Machine-readable ISO date for the time element. */
  dateTime: string;
  /** Article category shown after the date. */
  category: string;
};

/** One header menu of the fixture: its trigger label, panel title and links. */
export type InsightsIndexDemoHeaderMenu = {
  id: string;
  label: string;
  title: string;
  links: readonly { label: string; href: string }[];
};

export type InsightsIndexDemoCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  navLabel: string;
  menus: readonly InsightsIndexDemoHeaderMenu[];
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  searchGuidance: SearchGuidanceProps;
  utilityCta: { label: string; href: string };
  showCart: boolean;
  currencyLabel: string;
  currency: string;
  currencyOptions: readonly SiteHeaderCurrencyOption[];
  title: string;
  intro: string;
  emptyLabel: string;
  articles: readonly InsightsIndexDemoArticle[];
  footerLabel: string;
  groups: readonly SiteFooterGroup[];
  legal: string;
  socialLinks: readonly SiteFooterSocialLink[];
};

export const insightsIndexDemoCopy: Record<
  InsightsIndexDemoLocale,
  InsightsIndexDemoCopy
> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/insights",
    skipLabel: "Saltar al contenido",
    navLabel: "Principal",
    menus: [
      {
        id: "page",
        label: "Noticias",
        title: "Noticias",
        links: [{ label: "Noticias", href: "#content" }],
      },
    ],
    searchLabel: "Abrir búsqueda",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Buscar en el sitio",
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
    title: "Noticias del capítulo",
    intro:
      "Actividades, encuentros y guías para acompañar a los miembros del capítulo.",
    emptyLabel: "Todavía no hay noticias publicadas.",
    articles: [
      {
        href: "/ds/insights/encuentro-anual",
        title: "Crónica del encuentro anual del capítulo",
        imageAlt: "Emblema del capítulo",
        date: "12 de marzo de 2026",
        dateTime: "2026-03-12",
        category: "Eventos",
      },
      {
        href: "/ds/insights/taller-concienciacion",
        title: "Cómo preparamos el taller de concienciación",
        imageAlt: "Emblema del capítulo",
        date: "4 de marzo de 2026",
        dateTime: "2026-03-04",
        category: "Actividades",
      },
      {
        href: "/ds/insights/guia-certificacion",
        title: "Guía para preparar tu primera certificación",
        imageAlt: "Emblema del capítulo",
        date: "28 de febrero de 2026",
        dateTime: "2026-02-28",
        category: "Certificación",
      },
      {
        href: "/ds/insights/nuevos-miembros",
        title: "Damos la bienvenida a doce nuevos miembros",
        imageAlt: "Emblema del capítulo",
        date: "15 de enero de 2026",
        dateTime: "2026-01-15",
        category: "Capítulo",
      },
      {
        href: "/ds/insights/taller-incidentes",
        title: "Crónica del taller de respuesta a incidentes",
        imageAlt: "Emblema del capítulo",
        date: "22 de noviembre de 2025",
        dateTime: "2025-11-22",
        category: "Eventos",
      },
      {
        href: "/ds/insights/voz-de-un-miembro",
        title: "La voz de un miembro: de soporte a analista de seguridad",
        imageAlt: "Emblema del capítulo",
        date: "8 de octubre de 2025",
        dateTime: "2025-10-08",
        category: "Miembros",
      },
      {
        href: "/ds/insights/como-presentarse-al-cc",
        title: "Cómo presentarse al examen CC",
        imageAlt: "Emblema del capítulo",
        date: "24 de septiembre de 2025",
        dateTime: "2025-09-24",
        category: "Certificación",
      },
    ],
    footerLabel: "Pie",
    groups: [
      {
        label: "Capítulo",
        links: [
          { label: "Noticias", href: "/ds/insights" },
          { label: "Contacto", href: "/ds/contact" },
          { label: "Catálogo", href: "/ds" },
        ],
      },
    ],
    legal: "Capítulo de España",
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/94818701/",
        network: "linkedin",
      },
    ],
  },
  en: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/insights/en",
    skipLabel: "Skip to content",
    navLabel: "Main",
    menus: [
      {
        id: "page",
        label: "News",
        title: "News",
        links: [{ label: "News", href: "#content" }],
      },
    ],
    searchLabel: "Open search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Search the site",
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
    title: "Chapter news",
    intro:
      "Activities, meetings and guides to support the members of the chapter.",
    emptyLabel: "No news has been published yet.",
    articles: [
      {
        href: "/ds/insights/en/annual-meeting",
        title: "Annual chapter meeting recap",
        imageAlt: "Chapter emblem",
        date: "12 March 2026",
        dateTime: "2026-03-12",
        category: "Events",
      },
      {
        href: "/ds/insights/en/awareness-workshop",
        title: "How we ran the awareness workshop",
        imageAlt: "Chapter emblem",
        date: "4 March 2026",
        dateTime: "2026-03-04",
        category: "Activities",
      },
      {
        href: "/ds/insights/en/certification-guide",
        title: "A guide to preparing your first certification",
        imageAlt: "Chapter emblem",
        date: "28 February 2026",
        dateTime: "2026-02-28",
        category: "Certification",
      },
      {
        href: "/ds/insights/en/new-members",
        title: "Welcoming twelve new members",
        imageAlt: "Chapter emblem",
        date: "15 January 2026",
        dateTime: "2026-01-15",
        category: "Chapter",
      },
      {
        href: "/ds/insights/en/incident-response-workshop",
        title: "Incident response workshop recap",
        imageAlt: "Chapter emblem",
        date: "22 November 2025",
        dateTime: "2025-11-22",
        category: "Events",
      },
      {
        href: "/ds/insights/en/member-story",
        title: "Member story: from support desk to security analyst",
        imageAlt: "Chapter emblem",
        date: "8 October 2025",
        dateTime: "2025-10-08",
        category: "Members",
      },
      {
        href: "/ds/insights/en/sitting-the-cc-exam",
        title: "How to sit the CC exam",
        imageAlt: "Chapter emblem",
        date: "24 September 2025",
        dateTime: "2025-09-24",
        category: "Certification",
      },
    ],
    footerLabel: "Footer",
    groups: [
      {
        label: "Chapter",
        links: [
          { label: "News", href: "/ds/insights/en" },
          { label: "Contact", href: "/ds/contact/en" },
          { label: "Catalog", href: "/ds" },
        ],
      },
    ],
    legal: "Spain Chapter",
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/94818701/",
        network: "linkedin",
      },
    ],
  },
};
