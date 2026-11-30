import type { SiteFooterGroup } from "../../organisms/site-footer";
import type { SiteHeaderItem } from "../../organisms/site-header";

export type LinkedInPostGalleryLocale = "es" | "en";

export type LinkedInPostGalleryCopy = {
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
};

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640'%3E%3Crect width='640' height='640' fill='%233f8e44'/%3E%3C/svg%3E";
const logoSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='40'%3E%3Crect width='160' height='40' fill='%23000000'/%3E%3Ctext x='12' y='26' fill='%23ffffff' font-family='Arial, sans-serif' font-size='16'%3EISC2%3C/text%3E%3C/svg%3E";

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
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Publicaciones",
    menuLabel: "Menú",
    menuTitle: "LinkedIn",
    pageTitle: "Publicaciones LinkedIn",
    intro: "Demos de plantillas. No se publica en LinkedIn.",
    singleHeading: "Imagen única",
    carouselHeading: "Carrusel",
    homeLink: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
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
    searchSubmitLabel: "Search",
    searchPlaceholder: "Posts",
    menuLabel: "Menu",
    menuTitle: "LinkedIn",
    pageTitle: "LinkedIn posts",
    intro: "Template demos. Nothing is published to LinkedIn.",
    singleHeading: "Single image",
    carouselHeading: "Carousel",
    homeLink: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Chapter meetup in Madrid",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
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
  },
};
