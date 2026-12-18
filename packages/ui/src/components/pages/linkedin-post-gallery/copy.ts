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

export type LinkedInPostGalleryLocale = "es" | "en";

export type LinkedInPostGalleryCopy = {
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
  singleHeading: string;
  carouselHeading: string;
  homeLink: string;
  imageSrc: string;
  imageAlt: string;
  logoSrc: string;
  logoAlt: string;
  singleTitle: string;
  singleDescription: string;
  slideLabel: string;
  slideTitle: string;
  slideDescription: string;
  footerLabel: string;
  groups: readonly SiteFooterGroup[];
  legal: string;
  socialLinks: readonly SiteFooterSocialLink[];
};

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640'%3E%3Crect width='640' height='640' fill='%233f8e44'/%3E%3C/svg%3E";
const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

export const linkedInPostGalleryCopy: Record<
  LinkedInPostGalleryLocale,
  LinkedInPostGalleryCopy
> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/linkedin",
    skipLabel: "Saltar al contenido",
    navLabel: "Principal",
    items: [
      { label: "Imagen única", href: "#single-image" },
      { label: "Carrusel", href: "#carousel-slide" },
    ],
    searchLabel: "Buscar",
    searchCloseLabel: "Cerrar búsqueda",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Publicaciones",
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
    menuTitle: "LinkedIn",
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
    pageTitle: "Publicaciones LinkedIn",
    intro: "Demos de plantillas. No se publica en LinkedIn.",
    singleHeading: "Imagen única",
    carouselHeading: "Carrusel",
    homeLink: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt,
    singleTitle: "Próximo encuentro",
    singleDescription: "Únete al siguiente evento del capítulo en Madrid.",
    slideLabel: "1 / 3",
    slideTitle: "Próximo encuentro",
    slideDescription: "Únete al siguiente evento del capítulo en Madrid.",
    footerLabel: "Pie",
    groups: [
      {
        label: "Capítulo",
        links: [
          { label: "LinkedIn", href: "/ds/linkedin" },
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
    homeHref: "/ds/linkedin/en",
    skipLabel: "Skip to content",
    navLabel: "Main",
    items: [
      { label: "Single image", href: "#single-image" },
      { label: "Carousel", href: "#carousel-slide" },
    ],
    searchLabel: "Search",
    searchCloseLabel: "Close search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Posts",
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
    menuTitle: "LinkedIn",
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
    pageTitle: "LinkedIn posts",
    intro: "Template demos. Nothing is published to LinkedIn.",
    singleHeading: "Single image",
    carouselHeading: "Carousel",
    homeLink: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Chapter meetup in Madrid",
    logoSrc,
    logoAlt,
    singleTitle: "Next meetup",
    singleDescription: "Join the next chapter event in Madrid.",
    slideLabel: "1 / 3",
    slideTitle: "Next meetup",
    slideDescription: "Join the next chapter event in Madrid.",
    footerLabel: "Footer",
    groups: [
      {
        label: "Chapter",
        links: [
          { label: "LinkedIn", href: "/ds/linkedin/en" },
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
