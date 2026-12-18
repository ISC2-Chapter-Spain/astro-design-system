import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import type {
  SiteFooterGroup,
  SiteFooterSocialLink,
} from "../../organisms/site-footer";
import type {
  SiteHeaderItem,
  SiteHeaderSearchGuidance,
  SiteHeaderUtility,
} from "../../organisms/site-header";

export type PdfSampleDocumentLocale = "es" | "en";

export type PdfSampleDocumentCopy = {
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
  pageTitle: string;
  intro: string;
  coverHeading: string;
  contentHeading: string;
  homeLink: string;
  logoSrc: string;
  logoAlt: string;
  coverTitle: string;
  coverSubtitle: string;
  coverDate: string;
  contentHeaderLabel: string;
  contentSectionHeading: string;
  contentBody: string;
  contentBullets: readonly string[];
  contentPageLabel: string;
  footerLabel: string;
  groups: readonly SiteFooterGroup[];
  legal: string;
  socialLinks: readonly SiteFooterSocialLink[];
};

const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

export const pdfSampleDocumentCopy: Record<
  PdfSampleDocumentLocale,
  PdfSampleDocumentCopy
> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/pdf",
    skipLabel: "Saltar al contenido",
    navLabel: "Principal",
    items: [
      { label: "Portada", href: "#cover" },
      { label: "Contenido", href: "#content-section" },
    ],
    searchLabel: "Buscar",
    searchCloseLabel: "Cerrar búsqueda",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Documento",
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
    menuTitle: "PDF",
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
    pageTitle: "Documento PDF",
    intro: "Demo de plantillas. No se envía a una imprenta.",
    coverHeading: "Portada",
    contentHeading: "Contenido",
    homeLink: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    coverTitle: "Informe anual",
    coverSubtitle: "Capítulo de España",
    coverDate: "2026",
    contentHeaderLabel: "ISC2 Chapter Spain",
    contentSectionHeading: "Misión",
    contentBody: "El capítulo reúne a profesionales de la ciberseguridad.",
    contentBullets: ["Formación", "Comunidad"],
    contentPageLabel: "2",
    footerLabel: "Pie",
    groups: [
      {
        label: "Capítulo",
        links: [
          { label: "PDF", href: "/ds/pdf" },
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
    homeHref: "/ds/pdf/en",
    skipLabel: "Skip to content",
    navLabel: "Main",
    items: [
      { label: "Cover", href: "#cover" },
      { label: "Content", href: "#content-section" },
    ],
    searchLabel: "Search",
    searchCloseLabel: "Close search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Document",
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
    menuTitle: "PDF",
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
    pageTitle: "PDF document",
    intro: "Template demos. Nothing is sent to a print shop.",
    coverHeading: "Cover",
    contentHeading: "Content",
    homeLink: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    coverTitle: "Annual report",
    coverSubtitle: "ISC2 Chapter Spain",
    coverDate: "2026",
    contentHeaderLabel: "ISC2 Chapter Spain",
    contentSectionHeading: "Mission",
    contentBody: "The chapter brings cybersecurity professionals together.",
    contentBullets: ["Training", "Community"],
    contentPageLabel: "2",
    footerLabel: "Footer",
    groups: [
      {
        label: "Chapter",
        links: [
          { label: "PDF", href: "/ds/pdf/en" },
          { label: "Catalog", href: "/ds/en" },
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
