export type NewsletterWebPreviewLocale = "es" | "en";

export type NewsletterWebPreviewCopy = {
  wordmark: string;
  homeHref: string;
  skipLabel: string;
  title: string;
  description: string;
  storyBadge: string;
  storyTitle: string;
  storyText: string;
  storyHref: string;
  storyLinkLabel: string;
  footerLabel: string;
  legal: string;
  catalogLabel: string;
  catalogHref: string;
};

export const newsletterWebPreviewCopy: Record<
  NewsletterWebPreviewLocale,
  NewsletterWebPreviewCopy
> = {
  es: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/newsletter",
    skipLabel: "Saltar al contenido",
    title: "Boletín",
    description: "Una vista del boletín en el navegador.",
    storyBadge: "Artículo",
    storyTitle: "Encuentro en Madrid",
    storyText: "El capítulo se reúne en Madrid.",
    storyHref: "#encuentro",
    storyLinkLabel: "Ver el evento",
    footerLabel: "Pie",
    legal: "Capítulo de España",
    catalogLabel: "Catálogo",
    catalogHref: "/ds",
  },
  en: {
    wordmark: "ISC2 Chapter Spain",
    homeHref: "/ds/newsletter/en",
    skipLabel: "Skip to content",
    title: "Newsletter",
    description: "A newsletter read in the browser.",
    storyBadge: "Article",
    storyTitle: "Chapter meeting in Madrid",
    storyText: "The chapter meets in Madrid.",
    storyHref: "#meeting",
    storyLinkLabel: "View the event",
    footerLabel: "Footer",
    legal: "ISC2 Chapter Spain",
    catalogLabel: "Catalog",
    catalogHref: "/ds/en",
  },
};
