import type { InsightCardProps } from "../../molecules/insight-card";
import type { MissionObjective } from "../../organisms/mission-section";
import type {
  SiteFooterGroup,
  SiteFooterSocialLink,
} from "../../organisms/site-footer";
import type {
  SiteHeaderItem,
  SiteHeaderSearchGuidance,
  SiteHeaderUtility,
} from "../../organisms/site-header";

export type HomeDemoLocale = "es" | "en";

export type HomeDemoCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  navLabel: string;
  items: readonly SiteHeaderItem[];
  searchLabel: string;
  searchCloseLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  searchGuidance: SiteHeaderSearchGuidance;
  menuLabel: string;
  menuTitle: string;
  utility: SiteHeaderUtility;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroImageSrc: string;
  heroImageAlt: string;
  heroAction: string;
  heroSecondary: string;
  missionTitle: string;
  missionDescription: string;
  objectives: readonly MissionObjective[];
  missionAction: string;
  insightsTitle: string;
  insights: readonly InsightCardProps[];
  footerLabel: string;
  groups: readonly SiteFooterGroup[];
  legal: string;
  socialLinks: readonly SiteFooterSocialLink[];
};

export const homeDemoCopy: Record<HomeDemoLocale, HomeDemoCopy> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/home",
    skipLabel: "Saltar al contenido",
    navLabel: "Principal",
    items: [
      { label: "Inicio", href: "#content" },
      {
        label: "Eventos",
        title: "Eventos",
        columns: [
          {
            heading: "Calendario",
            items: [
              { label: "Próximos", href: "#agenda" },
              { label: "Archivo", href: "#archivo" },
            ],
          },
        ],
      },
    ],
    searchLabel: "Buscar",
    searchCloseLabel: "Cerrar búsqueda",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Certificaciones",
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
    menuLabel: "Menú",
    menuTitle: "Capítulo",
    utility: {
      registerLink: { label: "Inscríbete al examen", href: "#register" },
      searchLabel: "Abrir búsqueda",
      signInLink: { label: "Acceder", href: "#sign-in" },
      currencyLabel: "Moneda",
      currency: "usd",
      currencyOptions: [
        { value: "usd", label: "USD $" },
        { value: "eur", label: "EUR €" },
      ],
      cartLabel: "Carrito",
    },
    heroEyebrow: "ISC2 Chapter Spain",
    heroTitle: "Capítulo de España",
    heroDescription: "Formación y comunidad.",
    heroImageSrc: "https://placehold.org/900x1200/0a0a0a/ffffff?text=Hero",
    heroImageAlt: "Miembros del capítulo en un evento",
    heroAction: "Ver eventos",
    heroSecondary: "Contacto",
    missionTitle: "Misión",
    missionDescription: "Impulsar la ciberseguridad en España.",
    objectives: [
      { title: "Formación", text: "Cursos y talleres." },
      { title: "Comunidad", text: "Encuentros del capítulo." },
    ],
    missionAction: "Únete",
    insightsTitle: "Próximos",
    insights: [
      {
        href: "#madrid",
        title: "Encuentro en Madrid",
        imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Evento",
        imageAlt: "Miembros del capítulo en Madrid",
        date: "4 de diciembre de 2026",
        dateTime: "2026-12-04",
        category: "Evento",
      },
      {
        href: "#guia",
        title: "Guía de estudio",
        imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Guía",
        imageAlt: "",
        date: "12 de noviembre de 2026",
        dateTime: "2026-11-12",
        category: "Artículo",
      },
    ],
    footerLabel: "Pie",
    groups: [
      {
        label: "Capítulo",
        links: [
          { label: "Inicio", href: "/ds/home" },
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
    homeHref: "/ds/home/en",
    skipLabel: "Skip to content",
    navLabel: "Main",
    items: [
      { label: "Home", href: "#content" },
      {
        label: "Events",
        title: "Events",
        columns: [
          {
            heading: "Calendar",
            items: [
              { label: "Upcoming", href: "#agenda" },
              { label: "Archive", href: "#archive" },
            ],
          },
        ],
      },
    ],
    searchLabel: "Search",
    searchCloseLabel: "Close search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Certifications",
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
    menuLabel: "Menu",
    menuTitle: "Chapter",
    utility: {
      registerLink: { label: "Register for exam", href: "#register" },
      searchLabel: "Open search",
      signInLink: { label: "Sign in", href: "#sign-in" },
      currencyLabel: "Currency",
      currency: "usd",
      currencyOptions: [
        { value: "usd", label: "USD $" },
        { value: "eur", label: "EUR €" },
      ],
      cartLabel: "Cart",
    },
    heroEyebrow: "ISC2 Chapter Spain",
    heroTitle: "Meet the chapter",
    heroDescription: "Training and community.",
    heroImageSrc: "https://placehold.org/900x1200/0a0a0a/ffffff?text=Hero",
    heroImageAlt: "Chapter members at an event",
    heroAction: "View events",
    heroSecondary: "Contact",
    missionTitle: "Mission",
    missionDescription: "Advance cybersecurity in Spain.",
    objectives: [
      { title: "Training", text: "Courses and workshops." },
      { title: "Community", text: "Chapter meetings." },
    ],
    missionAction: "Join",
    insightsTitle: "Coming up",
    insights: [
      {
        href: "#meeting",
        title: "Chapter meeting in Madrid",
        imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Event",
        imageAlt: "Chapter members at the Madrid meeting",
        date: "December 4, 2026",
        dateTime: "2026-12-04",
        category: "Event",
      },
      {
        href: "#guide",
        title: "Study guide",
        imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Guide",
        imageAlt: "",
        date: "November 12, 2026",
        dateTime: "2026-11-12",
        category: "Article",
      },
    ],
    footerLabel: "Footer",
    groups: [
      {
        label: "Chapter",
        links: [
          { label: "Home", href: "/ds/home/en" },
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
    ],
    legal: "ISC2 Chapter Spain",
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/94818701/",
        network: "linkedin",
      },
    ],
  },
};
