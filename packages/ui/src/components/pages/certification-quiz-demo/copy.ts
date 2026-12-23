import type { SearchGuidanceProps } from "../../molecules/search-guidance";
import type {
  CertificationInterestAnswer,
  CertificationInterestStep,
} from "../../organisms/certification-interest-quiz";
import type {
  SiteFooterGroup,
  SiteFooterSocialLink,
} from "../../organisms/site-footer";
import type { SiteHeaderCurrencyOption } from "../../organisms/site-header";

export type CertificationQuizDemoLocale = "es" | "en";

/** One header menu of the fixture: its trigger label, panel title and links. */
export type CertificationQuizDemoHeaderMenu = {
  id: string;
  label: string;
  title: string;
  links: readonly { label: string; href: string }[];
};

export type CertificationQuizDemoCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  navLabel: string;
  menus: readonly CertificationQuizDemoHeaderMenu[];
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  searchGuidance: SearchGuidanceProps;
  utilityCta: { label: string; href: string };
  showCart: boolean;
  currencyLabel: string;
  currency: string;
  currencyOptions: readonly SiteHeaderCurrencyOption[];
  pageTitle: string;
  intro: string;
  quizTitle: string;
  steps: readonly CertificationInterestStep[];
  actionLabel: string;
  finishLabel: string;
  progressLabel: (current: number, total: number) => string;
  resultTitle: string;
  resultText: string;
  recorded: string;
  footerLabel: string;
  groups: readonly SiteFooterGroup[];
  legal: string;
  socialLinks: readonly SiteFooterSocialLink[];
};

const spanishSteps: readonly CertificationInterestStep[] = [
  {
    id: "experience",
    question: "¿Cuánta experiencia tienes?",
    options: [
      { value: "lt-1", label: "Menos de un año" },
      { value: "gt-1", label: "Más de un año" },
    ],
  },
  {
    id: "aim",
    question: "¿Qué buscas?",
    options: [
      { value: "exam", label: "Preparar un examen" },
      { value: "chapter", label: "Conocer el capítulo" },
    ],
  },
];

const englishSteps: readonly CertificationInterestStep[] = [
  {
    id: "experience",
    question: "How much experience do you have?",
    options: [
      { value: "lt-1", label: "Less than a year" },
      { value: "gt-1", label: "More than a year" },
    ],
  },
  {
    id: "aim",
    question: "What are you looking for?",
    options: [
      { value: "exam", label: "Prepare for an exam" },
      { value: "chapter", label: "Meet the chapter" },
    ],
  },
];

export const certificationQuizDemoCopy: Record<
  CertificationQuizDemoLocale,
  CertificationQuizDemoCopy
> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/quiz",
    skipLabel: "Saltar al contenido",
    navLabel: "Principal",
    menus: [
      {
        id: "page",
        label: "Cuestionario",
        title: "Cuestionario",
        links: [{ label: "Cuestionario", href: "#content" }],
      },
    ],
    searchLabel: "Abrir búsqueda",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Interés",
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
    pageTitle: "Cuestionario",
    intro: "Preguntas de ejemplo. No son un examen oficial.",
    quizTitle: "Tu interés",
    steps: spanishSteps,
    actionLabel: "Siguiente",
    finishLabel: "Ver el resultado",
    progressLabel: (current, total) => `Paso ${current} de ${total}`,
    resultTitle: "Listo",
    resultText: "Gracias. Esto es un ejemplo.",
    recorded: "Demo. Las respuestas no se guardan.",
    footerLabel: "Pie",
    groups: [
      {
        label: "Capítulo",
        links: [
          { label: "Cuestionario", href: "/ds/quiz" },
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
    homeHref: "/ds/quiz/en",
    skipLabel: "Skip to content",
    navLabel: "Main",
    menus: [
      {
        id: "page",
        label: "Quiz",
        title: "Quiz",
        links: [{ label: "Quiz", href: "#content" }],
      },
    ],
    searchLabel: "Open search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Interest",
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
    pageTitle: "Quiz",
    intro: "Sample questions. Not an official exam.",
    quizTitle: "Your interest",
    steps: englishSteps,
    actionLabel: "Next",
    finishLabel: "See the result",
    progressLabel: (current, total) => `Step ${current} of ${total}`,
    resultTitle: "Ready",
    resultText: "Thanks. This is a sample.",
    recorded: "Demo. The answers are not stored.",
    footerLabel: "Footer",
    groups: [
      {
        label: "Chapter",
        links: [
          { label: "Quiz", href: "/ds/quiz/en" },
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

export function certificationQuizDemoNotice(
  recorded: string,
  answers: readonly CertificationInterestAnswer[],
): string {
  return `${recorded} ${answers.map((answer) => answer.value).join(", ")}`.trim();
}
