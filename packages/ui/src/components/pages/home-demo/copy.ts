import type { InsightsOrEventsItem } from "../../organisms/insights-or-events-section";
import type { MissionObjective } from "../../organisms/mission-section";
import type {
  SiteFooterGroup,
  SiteFooterSocialLink,
} from "../../organisms/site-footer";
import type { SiteHeaderItem } from "../../organisms/site-header";

export type HomeDemoLocale = "es" | "en";

export type HomeDemoCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  navLabel: string;
  items: readonly SiteHeaderItem[];
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  menuLabel: string;
  menuTitle: string;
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
  insights: readonly InsightsOrEventsItem[];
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
        items: [
          { label: "Próximos", href: "#agenda" },
          { label: "Archivo", href: "#archivo" },
        ],
      },
    ],
    searchLabel: "Buscar",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Certificaciones",
    menuLabel: "Menú",
    menuTitle: "Capítulo",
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
        badge: "Evento",
        title: "Encuentro en Madrid",
        text: "El capítulo se reúne en Madrid.",
        href: "#madrid",
        linkLabel: "Ver el evento",
      },
      {
        badge: "Artículo",
        title: "Guía de estudio",
        text: "Una guía para empezar.",
        href: "#guia",
        linkLabel: "Leer el artículo",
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
        items: [
          { label: "Upcoming", href: "#agenda" },
          { label: "Archive", href: "#archive" },
        ],
      },
    ],
    searchLabel: "Search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Certifications",
    menuLabel: "Menu",
    menuTitle: "Chapter",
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
        badge: "Event",
        badgeVariant: "outline",
        title: "Chapter meeting in Madrid",
        text: "The chapter meets in Madrid.",
        href: "#meeting",
        linkLabel: "View the event",
      },
      {
        badge: "Article",
        title: "Study guide",
        text: "A guide to get started.",
        href: "#guide",
        linkLabel: "Read the article",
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
