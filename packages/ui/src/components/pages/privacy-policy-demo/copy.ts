import type { SearchGuidanceProps } from "../../molecules/search-guidance";
import type {
  SiteFooterGroup,
  SiteFooterSocialLink,
} from "../../organisms/site-footer";
import type { SiteHeaderCurrencyOption } from "../../organisms/site-header";

export type PrivacyPolicyDemoLocale = "es" | "en";

/** One block of policy prose. The demo renders each kind as the matching element. */
export type PrivacyPolicyDemoBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: readonly string[] }
  | {
      kind: "link";
      text: string;
      linkLabel: string;
      linkHref: string;
      closing: string;
    };

/** One policy section. The id is the heading anchor the table of contents links to. */
export type PrivacyPolicyDemoSection = {
  id: string;
  heading: string;
  blocks: readonly PrivacyPolicyDemoBlock[];
};

/** One header menu of the fixture: its trigger label, panel title and links. */
export type PrivacyPolicyDemoHeaderMenu = {
  id: string;
  label: string;
  title: string;
  links: readonly { label: string; href: string }[];
};

export type PrivacyPolicyDemoCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  navLabel: string;
  menus: readonly PrivacyPolicyDemoHeaderMenu[];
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
  updatedLabel: string;
  updatedDate: string;
  tocLabel: string;
  sections: readonly PrivacyPolicyDemoSection[];
  footerLabel: string;
  groups: readonly SiteFooterGroup[];
  legal: string;
  socialLinks: readonly SiteFooterSocialLink[];
};

export const privacyPolicyDemoCopy: Record<
  PrivacyPolicyDemoLocale,
  PrivacyPolicyDemoCopy
> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/privacy",
    skipLabel: "Saltar al contenido",
    navLabel: "Principal",
    menus: [
      {
        id: "page",
        label: "Privacidad",
        title: "Privacidad",
        links: [{ label: "Privacidad", href: "#content" }],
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
    title: "Política de privacidad",
    updatedLabel: "Última actualización:",
    updatedDate: "1 de enero de 2026",
    tocLabel: "Contenido de la página",
    sections: [
      {
        id: "datos",
        heading: "Datos que recogemos",
        blocks: [
          {
            kind: "paragraph",
            text: "Recogemos solo los datos que nos facilitas al escribirnos o al apuntarte a una actividad del capítulo.",
          },
          {
            kind: "list",
            items: [
              "Nombre y dirección de correo electrónico.",
              "El mensaje que envías desde el formulario de contacto.",
              "Los datos técnicos que el navegador registra al visitar la web.",
            ],
          },
        ],
      },
      {
        id: "uso",
        heading: "Cómo usamos tus datos",
        blocks: [
          {
            kind: "paragraph",
            text: "Usamos tus datos para responderte, gestionar tu inscripción en eventos y enviarte las comunicaciones que hayas aceptado.",
          },
          {
            kind: "paragraph",
            text: "No tomamos decisiones automatizadas ni elaboramos perfiles con esa información.",
          },
        ],
      },
      {
        id: "cookies",
        heading: "Cookies",
        blocks: [
          {
            kind: "paragraph",
            text: "La web usa cookies técnicas para recordar tus preferencias de idioma y mantener la sesión.",
          },
          {
            kind: "list",
            items: [
              "Cookies técnicas: necesarias para que la web funcione.",
              "Cookies de medición: solo si las aceptas.",
            ],
          },
        ],
      },
      {
        id: "cesion",
        heading: "Con quién compartimos",
        blocks: [
          {
            kind: "paragraph",
            text: "No vendemos tus datos. Los compartimos solo con los proveedores que nos prestan el servicio de correo y el alojamiento de la web.",
          },
        ],
      },
      {
        id: "conservacion",
        heading: "Cuánto tiempo los guardamos",
        blocks: [
          {
            kind: "paragraph",
            text: "Conservamos los mensajes de contacto mientras dure la conversación y, después, durante el plazo legal que corresponda.",
          },
        ],
      },
      {
        id: "derechos",
        heading: "Tus derechos",
        blocks: [
          {
            kind: "paragraph",
            text: "Puedes solicitar el acceso, la rectificación, la supresión o la portabilidad de tus datos.",
          },
          {
            kind: "link",
            text: "Para ejercer cualquiera de estos derechos, escríbenos desde la ",
            linkLabel: "página de contacto",
            linkHref: "/ds/contact",
            closing: ".",
          },
        ],
      },
      {
        id: "contacto",
        heading: "Contacto",
        blocks: [
          {
            kind: "paragraph",
            text: "Si tienes dudas sobre esta política, escribe al capítulo y te responderemos lo antes posible.",
          },
        ],
      },
    ],
    footerLabel: "Pie",
    groups: [
      {
        label: "Capítulo",
        links: [
          { label: "Privacidad", href: "/ds/privacy" },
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
    homeHref: "/ds/privacy/en",
    skipLabel: "Skip to content",
    navLabel: "Main",
    menus: [
      {
        id: "page",
        label: "Privacy",
        title: "Privacy",
        links: [{ label: "Privacy", href: "#content" }],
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
    title: "Privacy policy",
    updatedLabel: "Last updated:",
    updatedDate: "1 January 2026",
    tocLabel: "On this page",
    sections: [
      {
        id: "data",
        heading: "Data we collect",
        blocks: [
          {
            kind: "paragraph",
            text: "We collect only the data you give us when you write to us or sign up for a chapter activity.",
          },
          {
            kind: "list",
            items: [
              "Name and email address.",
              "The message you send from the contact form.",
              "Technical data your browser records when you visit the site.",
            ],
          },
        ],
      },
      {
        id: "use",
        heading: "How we use your data",
        blocks: [
          {
            kind: "paragraph",
            text: "We use your data to answer you, manage your event registration and send the communications you agreed to receive.",
          },
          {
            kind: "paragraph",
            text: "We do not make automated decisions or build profiles from that information.",
          },
        ],
      },
      {
        id: "cookies",
        heading: "Cookies",
        blocks: [
          {
            kind: "paragraph",
            text: "The site uses technical cookies to remember your language preference and keep your session.",
          },
          {
            kind: "list",
            items: [
              "Technical cookies: required for the site to work.",
              "Measurement cookies: only if you accept them.",
            ],
          },
        ],
      },
      {
        id: "sharing",
        heading: "Who we share it with",
        blocks: [
          {
            kind: "paragraph",
            text: "We do not sell your data. We share it only with the providers that run our email service and host the site.",
          },
        ],
      },
      {
        id: "retention",
        heading: "How long we keep it",
        blocks: [
          {
            kind: "paragraph",
            text: "We keep contact messages for as long as the conversation lasts and, afterwards, for the legal period that applies.",
          },
        ],
      },
      {
        id: "rights",
        heading: "Your rights",
        blocks: [
          {
            kind: "paragraph",
            text: "You may ask for access to, correction of, deletion of or portability of your data.",
          },
          {
            kind: "link",
            text: "To exercise any of these rights, write to us from the ",
            linkLabel: "contact page",
            linkHref: "/ds/contact/en",
            closing: ".",
          },
        ],
      },
      {
        id: "contact",
        heading: "Contact",
        blocks: [
          {
            kind: "paragraph",
            text: "If you have questions about this policy, write to the chapter and we will answer as soon as we can.",
          },
        ],
      },
    ],
    footerLabel: "Footer",
    groups: [
      {
        label: "Chapter",
        links: [
          { label: "Privacy", href: "/ds/privacy/en" },
          { label: "Contact", href: "/ds/contact/en" },
          { label: "Catalog", href: "/ds" },
        ],
      },
    ],
    legal: "Chapter Spain",
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/94818701/",
        network: "linkedin",
      },
    ],
  },
};
