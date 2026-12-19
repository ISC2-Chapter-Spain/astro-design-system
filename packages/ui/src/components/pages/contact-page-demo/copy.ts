import type { ContactFormValues } from "../../organisms/contact-form";
import type {
  SiteFooterGroup,
  SiteFooterSocialLink,
} from "../../organisms/site-footer";
import type {
  SiteHeaderItem,
  SiteHeaderSearchGuidance,
  SiteHeaderUtility,
} from "../../organisms/site-header";

export type ContactPageDemoLocale = "es" | "en";

export type ContactPageDemoTopic = {
  value: string;
  label: string;
};

export type ContactPageDemoCopy = {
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
  formTitle: string;
  nameLabel: string;
  emailLabel: string;
  topicLabel: string;
  topicPlaceholder: string;
  topicOptions: readonly ContactPageDemoTopic[];
  messageLabel: string;
  consentLabel: string;
  submitLabel: string;
  sent: string;
  footerLabel: string;
  groups: readonly SiteFooterGroup[];
  legal: string;
  socialLinks: readonly SiteFooterSocialLink[];
};

export const contactPageDemoCopy: Record<
  ContactPageDemoLocale,
  ContactPageDemoCopy
> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/contact",
    skipLabel: "Saltar al contenido",
    navLabel: "Principal",
    items: [{ label: "Contacto", href: "#content" }],
    searchLabel: "Buscar",
    searchCloseLabel: "Cerrar búsqueda",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Mensaje",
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
    menuTitle: "Contacto",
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
    pageTitle: "Contacto",
    intro: "Escribe al capítulo.",
    formTitle: "Contacto",
    nameLabel: "Nombre",
    emailLabel: "Correo",
    topicLabel: "Motivo",
    topicPlaceholder: "Elige un motivo",
    topicOptions: [
      { value: "membresia", label: "Membresía" },
      { value: "evento", label: "Evento" },
    ],
    messageLabel: "Mensaje",
    consentLabel: "Acepto que el capítulo guarde este mensaje.",
    submitLabel: "Enviar",
    sent: "Demo. El mensaje no se ha enviado.",
    footerLabel: "Pie",
    groups: [
      {
        label: "Capítulo",
        links: [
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
    homeHref: "/ds/contact/en",
    skipLabel: "Skip to content",
    navLabel: "Main",
    items: [{ label: "Contact", href: "#content" }],
    searchLabel: "Search",
    searchCloseLabel: "Close search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Message",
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
    menuTitle: "Contact",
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
    pageTitle: "Contact",
    intro: "Write to the chapter.",
    formTitle: "Contact",
    nameLabel: "Name",
    emailLabel: "Email",
    topicLabel: "Topic",
    topicPlaceholder: "Choose a topic",
    topicOptions: [
      { value: "membership", label: "Membership" },
      { value: "event", label: "Event" },
    ],
    messageLabel: "Message",
    consentLabel: "I agree the chapter may keep this message.",
    submitLabel: "Send",
    sent: "Demo. The message was not sent.",
    footerLabel: "Footer",
    groups: [
      {
        label: "Chapter",
        links: [
          { label: "Contact", href: "/ds/contact/en" },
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

export function contactPageDemoNotice(
  sent: string,
  values: ContactFormValues,
): string {
  return `${sent} ${values.name}`.trim();
}
