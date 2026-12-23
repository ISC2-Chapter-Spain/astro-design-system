import type { InsightCardProps } from "../../molecules/insight-card";
import type { SearchGuidanceProps } from "../../molecules/search-guidance";
import type { MissionObjective } from "../../organisms/mission-section";
import type {
  SiteFooterGroup,
  SiteFooterSocialLink,
} from "../../organisms/site-footer";
import type { SiteHeaderCurrencyOption } from "../../organisms/site-header";

export type HomeDemoLocale = "es" | "en";

/** One header menu of the fixture: its trigger label, panel title and links. */
export type HomeDemoHeaderMenu = {
  id: string;
  label: string;
  title: string;
  links: readonly { label: string; href: string }[];
};

export type HomeDemoCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  navLabel: string;
  menus: readonly HomeDemoHeaderMenu[];
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  searchGuidance: SearchGuidanceProps;
  utilityCta: { label: string; href: string };
  showCart: boolean;
  currencyLabel: string;
  currency: string;
  currencyOptions: readonly SiteHeaderCurrencyOption[];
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
    menus: [
      {
        id: "chapter",
        label: "Capítulo",
        title: "Capítulo",
        links: [{ label: "Inicio", href: "#content" }],
      },
      {
        id: "events",
        label: "Eventos",
        title: "Eventos",
        links: [
          { label: "Próximos", href: "#agenda" },
          { label: "Archivo", href: "#archivo" },
        ],
      },
    ],
    searchLabel: "Abrir búsqueda",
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
    utilityCta: { label: "Inscríbete al examen", href: "#register" },
    showCart: true,
    currencyLabel: "Moneda",
    currency: "usd",
    currencyOptions: [
      { value: "usd", label: "USD $" },
      { value: "eur", label: "EUR €" },
    ],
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
    menus: [
      {
        id: "chapter",
        label: "Chapter",
        title: "Chapter",
        links: [{ label: "Home", href: "#content" }],
      },
      {
        id: "events",
        label: "Events",
        title: "Events",
        links: [
          { label: "Upcoming", href: "#agenda" },
          { label: "Archive", href: "#archive" },
        ],
      },
    ],
    searchLabel: "Open search",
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
    utilityCta: { label: "Register for exam", href: "#register" },
    showCart: true,
    currencyLabel: "Currency",
    currency: "usd",
    currencyOptions: [
      { value: "usd", label: "USD $" },
      { value: "eur", label: "EUR €" },
    ],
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
