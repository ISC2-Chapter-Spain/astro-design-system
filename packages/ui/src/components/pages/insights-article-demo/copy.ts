import type { SearchGuidanceProps } from "../../molecules/search-guidance";
import type {
  SiteFooterGroup,
  SiteFooterSocialLink,
} from "../../organisms/site-footer";
import type { SiteHeaderCurrencyOption } from "../../organisms/site-header";

export type InsightsArticleDemoLocale = "es" | "en";

/** One block of article body. The demo maps each kind to its markup inside Prose. */
export type InsightsArticleDemoBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "list"; ordered?: boolean; items: readonly string[] }
  | { kind: "quote"; text: string; attribution: string }
  | {
      kind: "link";
      text: string;
      linkLabel: string;
      linkHref: string;
      closing: string;
    }
  | { kind: "image"; alt: string; caption: string }
  | { kind: "code"; text: string };

/** One article section. The heading renders as h2; body subheadings are h3. */
export type InsightsArticleDemoSection = {
  heading: string;
  blocks: readonly InsightsArticleDemoBlock[];
};

export type InsightsArticleDemoLink = {
  label: string;
  href: string;
};

export type InsightsArticleDemoArticle = {
  category: string;
  title: string;
  author: string;
  date: string;
  readingTime: string;
  coverAlt: string;
  sections: readonly InsightsArticleDemoSection[];
  navLabel: string;
  menus: readonly InsightsArticleDemoHeaderMenu[];
  previous: InsightsArticleDemoLink;
  next: InsightsArticleDemoLink;
};

/** One header menu of the fixture: its trigger label, panel title and links. */
export type InsightsArticleDemoHeaderMenu = {
  id: string;
  label: string;
  title: string;
  links: readonly { label: string; href: string }[];
};

export type InsightsArticleDemoCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  navLabel: string;
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  searchGuidance: SearchGuidanceProps;
  utilityCta: { label: string; href: string };
  showCart: boolean;
  currencyLabel: string;
  currency: string;
  currencyOptions: readonly SiteHeaderCurrencyOption[];
  article: InsightsArticleDemoArticle;
  footerLabel: string;
  groups: readonly SiteFooterGroup[];
  legal: string;
  socialLinks: readonly SiteFooterSocialLink[];
};

export const insightsArticleDemoCopy: Record<
  InsightsArticleDemoLocale,
  InsightsArticleDemoCopy
> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/insights-article",
    skipLabel: "Saltar al contenido",
    navLabel: "Principal",
    menus: [
      {
        id: "page",
        label: "Artículo",
        title: "Artículo",
        links: [{ label: "Artículo", href: "#content" }],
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
    article: {
      category: "Certificación",
      title: "Guía para preparar tu primera certificación",
      author: "Ana Pérez",
      date: "28 de febrero de 2026",
      readingTime: "6 min de lectura",
      coverAlt: "Logotipo del capítulo ISC2 España",
      navLabel: "Seguir leyendo",
      previous: {
        label: "Anterior: Crónica del encuentro anual del capítulo",
        href: "/ds/insights/encuentro-anual",
      },
      next: {
        label: "Siguiente: Damos la bienvenida a doce nuevos miembros",
        href: "/ds/insights/nuevos-miembros",
      },
      sections: [
        {
          heading: "Antes de empezar",
          blocks: [
            {
              kind: "paragraph",
              text: "Elegir una certificación es una decisión de carrera, no solo un examen. Antes de inscribirte, revisa qué dominio te pide tu puesto actual y cuál quieres tener dentro de dos años.",
            },
            {
              kind: "list",
              items: [
                "Lee la descripción oficial del programa y sus dominios.",
                "Comprueba los requisitos de experiencia previa.",
                "Reserva una fecha de examen que te deje margen real.",
              ],
            },
          ],
        },
        {
          heading: "Planificar el estudio",
          blocks: [
            {
              kind: "paragraph",
              text: "Un plan que no cabe en tu semana no es un plan. Empieza por contar las horas que puedes sostener durante dos meses y repártelas entre los dominios con menos peso primero.",
            },
            { kind: "subheading", text: "Reparto semanal" },
            {
              kind: "list",
              ordered: true,
              items: [
                "Dos sesiones cortas para lectura de conceptos.",
                "Una sesión larga para preguntas de práctica.",
                "Un repaso semanal de los errores anotados.",
              ],
            },
            {
              kind: "paragraph",
              text: "Deja la última semana libre de materia nueva: solo repaso y simulacros cronometrados.",
            },
          ],
        },
        {
          heading: "Recursos oficiales",
          blocks: [
            {
              kind: "link",
              text: "El temario cambia con el tiempo, así que conviene contrastar cualquier apunte con la fuente.",
              linkLabel: "la página oficial del programa",
              linkHref: "https://www.isc2.org/",
              closing:
                " Ahí publican la versión vigente de los dominios y los pesos del examen.",
            },
          ],
        },
        {
          heading: "Práctica y simulacros",
          blocks: [
            {
              kind: "paragraph",
              text: "Los simulacros sirven para medir resistencia y para detectar dominios flojos, no para memorizar preguntas. Anota cada fallo y vuelve al concepto, no a la respuesta.",
            },
            {
              kind: "image",
              alt: "Emblema del capítulo",
              caption: "Emblema del capítulo ISC2 España.",
            },
            {
              kind: "paragraph",
              text: "Cada simulacro completo consume casi lo mismo que el examen real, así que planifícalos como jornadas de mañana.",
            },
          ],
        },
        {
          heading: "El día del examen",
          blocks: [
            {
              kind: "paragraph",
              text: "Duerme, desayuna y llega con margen. Los primeros minutos son para leer las instrucciones con calma y confirmar el reloj.",
            },
            {
              kind: "quote",
              text: "Ninguna pregunta del examen premia la prisa: la primera respuesta casi nunca es la mejor.",
              attribution: "Nota de un examinador del capítulo",
            },
          ],
        },
        {
          heading: "Registrar el avance",
          blocks: [
            {
              kind: "paragraph",
              text: "Un registro corto de lo que estudiaste cada semana te dice más que cualquier sensación de preparación.",
            },
            {
              kind: "code",
              text: "Semana 1 · Dominio 1 · 3 h · 40 preguntas\nSemana 2 · Dominio 2 · 2 h · 30 preguntas\nSemana 3 · Repaso · 2 h · 60 preguntas",
            },
            {
              kind: "paragraph",
              text: "Al llegar a la última semana, el registro muestra con claridad qué dominios necesitan otro repaso.",
            },
          ],
        },
      ],
    },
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
    homeHref: "/ds/insights-article/en",
    skipLabel: "Skip to content",
    navLabel: "Main",
    menus: [
      {
        id: "page",
        label: "Article",
        title: "Article",
        links: [{ label: "Article", href: "#content" }],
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
    article: {
      category: "Certification",
      title: "How to prepare for your first certification",
      author: "Ana Pérez",
      date: "28 February 2026",
      readingTime: "6 min read",
      coverAlt: "ISC2 Spain Chapter logo",
      navLabel: "Keep reading",
      previous: {
        label: "Previous: Annual chapter gathering recap",
        href: "/ds/insights/en/encuentro-anual",
      },
      next: {
        label: "Next: Welcome to twelve new members",
        href: "/ds/insights/en/nuevos-miembros",
      },
      sections: [
        {
          heading: "Before you start",
          blocks: [
            {
              kind: "paragraph",
              text: "Choosing a certification is a career decision, not just an exam. Before you register, check which domain fits the role you hold and the role you want in two years.",
            },
            {
              kind: "list",
              items: [
                "Read the official program outline and its domains.",
                "Check the previous-experience requirements.",
                "Book an exam date that leaves real margin.",
              ],
            },
          ],
        },
        {
          heading: "Plan your study",
          blocks: [
            {
              kind: "paragraph",
              text: "A plan that does not fit your week is not a plan. Start by counting the hours you can sustain for two months and split them across the lighter domains first.",
            },
            { kind: "subheading", text: "Weekly split" },
            {
              kind: "list",
              ordered: true,
              items: [
                "Two short sessions for reading concepts.",
                "One long session for practice questions.",
                "One weekly review of the errors you logged.",
              ],
            },
            {
              kind: "paragraph",
              text: "Leave the last week free of new material: review and timed mock exams only.",
            },
          ],
        },
        {
          heading: "Official resources",
          blocks: [
            {
              kind: "link",
              text: "The outline changes over time, so every note is worth checking against the source:",
              linkLabel: "the official program page",
              linkHref: "https://www.isc2.org/",
              closing:
                " It publishes the current domain wording and exam weights.",
            },
          ],
        },
        {
          heading: "Practice and mock exams",
          blocks: [
            {
              kind: "paragraph",
              text: "Mock exams measure stamina and expose weak domains; they are not for memorising questions. Log every miss and go back to the concept, not the answer.",
            },
            {
              kind: "image",
              alt: "Chapter emblem",
              caption: "ISC2 Spain Chapter emblem.",
            },
            {
              kind: "paragraph",
              text: "Each full mock costs as much stamina as the real exam, so schedule them as morning sessions.",
            },
          ],
        },
        {
          heading: "Exam day",
          blocks: [
            {
              kind: "paragraph",
              text: "Sleep, eat and arrive with margin. The first minutes are for reading the instructions calmly and checking the clock.",
            },
            {
              kind: "quote",
              text: "No exam question rewards haste: the first answer is almost never the best one.",
              attribution: "Note from a chapter examiner",
            },
          ],
        },
        {
          heading: "Track your progress",
          blocks: [
            {
              kind: "paragraph",
              text: "A short log of what you studied each week tells you more than any feeling of readiness.",
            },
            {
              kind: "code",
              text: "Week 1 · Domain 1 · 3 h · 40 questions\nWeek 2 · Domain 2 · 2 h · 30 questions\nWeek 3 · Review · 2 h · 60 questions",
            },
            {
              kind: "paragraph",
              text: "By the last week, the log shows plainly which domains need one more pass.",
            },
          ],
        },
      ],
    },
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
