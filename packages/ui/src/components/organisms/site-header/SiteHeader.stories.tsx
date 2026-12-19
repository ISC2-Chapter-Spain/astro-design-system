import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { SiteHeader, type SiteHeaderProps } from "./SiteHeader";
import type {
  SiteHeaderCurrencyOption,
  SiteHeaderItem,
  SiteHeaderUtility,
} from "./types";

const spanishItems: readonly SiteHeaderItem[] = [
  { label: "Inicio", href: "#inicio" },
  {
    label: "Eventos",
    title: "Eventos",
    columns: [
      {
        heading: "Calendario",
        items: [
          { label: "Próximos", href: "#proximos" },
          { label: "Archivo", href: "#archivo" },
        ],
      },
    ],
  },
  { label: "Contacto", href: "#contacto" },
];

const aboutIsc2Items: readonly SiteHeaderItem[] = [
  { label: "Inicio", href: "#inicio" },
  {
    label: "Sobre ISC2",
    title: "Sobre ISC2",
    columns: [
      {
        heading: "Nuestra asociación",
        items: [
          { label: "Quiénes somos", href: "#quienes-somos" },
          { label: "Gobernanza", href: "#gobernanza" },
          { label: "Junta directiva", href: "#junta-directiva" },
          { label: "Liderazgo", href: "#liderazgo" },
        ],
      },
      {
        items: [
          { label: "ISC2 Insights", href: "#insights" },
          { label: "Defensa", href: "#defensa" },
          { label: "Sala de prensa", href: "#prensa" },
          { label: "Contacto", href: "#contacto" },
        ],
      },
      {
        heading: "Programas",
        items: [
          { label: "Investigación", href: "#investigacion" },
          {
            label: "Becas de ciberseguridad",
            href: "https://www.iamcybersafe.org/s/scholarships",
            external: true,
          },
          { label: "Carreras profesionales", href: "#carreras" },
        ],
      },
    ],
  },
  { label: "Contacto", href: "#contacto" },
];

const englishItems: readonly SiteHeaderItem[] = [
  { label: "Home", href: "#home" },
  {
    label: "Events",
    title: "Events",
    columns: [
      {
        heading: "Calendar",
        items: [
          { label: "Upcoming", href: "#upcoming" },
          { label: "Archive", href: "#archive" },
        ],
      },
    ],
  },
  { label: "Contact", href: "#contact" },
];

/** Playground knobs; navigation items stay a fixed fixture. */
const storyCurrencyOptions: readonly SiteHeaderCurrencyOption[] = [
  { value: "usd", label: "USD $" },
  { value: "eur", label: "EUR €" },
];

function storyUtility(locale: "es" | "en"): SiteHeaderUtility {
  return locale === "es"
    ? {
        registerLink: { label: "Inscríbete al examen", href: "#register" },
        searchLabel: "Abrir búsqueda",
        signInLink: { label: "Acceder", href: "#sign-in" },
        currencyLabel: "Moneda",
        currency: "usd",
        currencyOptions: storyCurrencyOptions,
        cartLabel: "Carrito",
      }
    : {
        registerLink: { label: "Register for exam", href: "#register" },
        searchLabel: "Open search",
        signInLink: { label: "Sign in", href: "#sign-in" },
        currencyLabel: "Currency",
        currency: "usd",
        currencyOptions: storyCurrencyOptions,
        cartLabel: "Cart",
      };
}

const searchGuidanceCopy = {
  es: {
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
  en: {
    tipsLabel: "Try The Following",
    tips: [
      "Check your spelling and try again.",
      "Search for simpler, shorter terms.",
      "Search for something less specific.",
    ],
    recommendedLabel: "ISC2 Recommends",
    recommended: [
      { label: "ISC2 Certification Training", href: "/training" },
      { label: "ISC2 Certifications", href: "/certifications" },
      {
        label: "ISC2 Events and Webinars",
        href: "/professional-development/events",
      },
    ],
    quickLabel: "Quick Access",
    quickLinks: [{ label: "My Courses", href: "/Dashboard/Courses-Exams" }],
  },
} as const;

type SiteHeaderPlaygroundArgs = {
  homeHref: string;
  skipHref: string;
  logoSrc: string;
  logoAlt: string;
  wordmark: string;
  skipLabel: string;
  navLabel: string;
  searchLabel: string;
  searchSubmitLabel: string;
  searchPlaceholder: string;
  searchTriggerLabel: string;
  searchCloseLabel: string;
  searchGuidance: SiteHeaderProps["searchGuidance"];
  menuLabel: string;
  menuTitle: string;
  utility: SiteHeaderUtility;
};

/**
 * SiteHeader is the chapter header: an inset floating card holding the brand
 * lockup, the navigation row, and the right-hand controls. Search is the
 * magnifier that opens the header's own search panel at every width, with the
 * required `searchGuidance` row under the field; the menu toggle appears below
 * `md`, where the navigation row is hidden. The default
 * card is absolute and floats over the page, so the surrounding page reserves a
 * top offset; `sticky` keeps the card in flow and sticks it to the viewport.
 * The logo source, every label, and every destination come from the caller.
 * `utility` is the dark strip that hangs above the card with the register
 * link, the search trigger, sign-in, the currency picker, and the cart; the
 * header always renders it and the card keeps its own magnifier below `md`
 * only.
 */
const meta = {
  title: "organisms/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  args: {
    homeHref: "#inicio",
    logoSrc: chapterSpainLockupLogoSrc,
    logoAlt: chapterSpainLogoAlt,
    wordmark: chapterSpainLogoAlt,
    skipLabel: "Saltar al contenido",
    skipHref: "#contenido",
    navLabel: "Principal",
    searchLabel: "Buscar",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Certificaciones",
    searchTriggerLabel: "Abrir búsqueda",
    searchCloseLabel: "Cerrar búsqueda",
    searchGuidance: searchGuidanceCopy.es,
    menuLabel: "Abrir menú",
    menuTitle: "Capítulo",
    utility: storyUtility("es"),
  },
  argTypes: {
    homeHref: {
      control: "text",
      description: "Home destination for the brand lockup",
    },
    skipHref: {
      control: "text",
      description: "Target of the skip link, including the hash",
    },
    logoSrc: {
      control: "text",
      description: "Logo image source (empty falls back to the wordmark)",
    },
    logoAlt: {
      control: "text",
      description: "Logo alt text (empty makes the logo decorative)",
    },
    wordmark: {
      control: "text",
      description: "Chapter name used when no logo source is set",
    },
    skipLabel: {
      control: "text",
      description: "Skip link text",
    },
    navLabel: {
      control: "text",
      description: "Accessible name of the navigation",
    },
    searchLabel: {
      control: "text",
      description: "Accessible name of the search field",
    },
    searchSubmitLabel: {
      control: "text",
      description: "Search submit text",
    },
    searchPlaceholder: {
      control: "text",
      description: "Search placeholder (empty hides it)",
    },
    searchTriggerLabel: {
      control: "text",
      description: "Accessible name of the narrow-viewport search icon",
    },
    searchCloseLabel: {
      control: "text",
      description: "Visible text and accessible name of the close control",
    },
    menuLabel: {
      control: "text",
      description: "Accessible name of the narrow-viewport menu icon",
    },
    menuTitle: {
      control: "text",
      description: "Title of the narrow-viewport menu panel",
    },
  },
  parameters: {
    controls: {
      include: [
        "homeHref",
        "skipHref",
        "logoSrc",
        "logoAlt",
        "wordmark",
        "skipLabel",
        "navLabel",
        "searchLabel",
        "searchSubmitLabel",
        "searchPlaceholder",
        "searchTriggerLabel",
        "searchCloseLabel",
        "menuLabel",
        "menuTitle",
      ],
    },
  },
} satisfies Meta<SiteHeaderPlaygroundArgs>;

export default meta;

type Story = StoryObj<SiteHeaderPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ searchPlaceholder, logoSrc, logoAlt, ...args }) => (
    <SiteHeader
      {...args}
      logoSrc={logoSrc || undefined}
      logoAlt={logoAlt || undefined}
      searchPlaceholder={searchPlaceholder || undefined}
      items={spanishItems}
    />
  ),
  parameters: { layout: "fullscreen" },
};

function HeaderDemo(props: SiteHeaderProps) {
  const [query, setQuery] = useState("");
  const mainId = props.skipHref.replace("#", "");
  return (
    <div className="relative pt-28">
      <SiteHeader
        {...props}
        onSearch={(next) => {
          setQuery(next);
        }}
      />
      <main id={mainId} className="p-4 text-sm text-foreground">
        {query}
      </main>
    </div>
  );
}

/** Spanish chapter header with the chapter lockup. Search prints the query. */
export const Default: Story = {
  render: () => (
    <HeaderDemo
      homeHref="#inicio"
      logoSrc={chapterSpainLockupLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      skipLabel="Saltar al contenido"
      skipHref="#contenido"
      navLabel="Principal"
      items={spanishItems}
      searchLabel="Buscar"
      searchSubmitLabel="Buscar"
      searchGuidance={searchGuidanceCopy.es}
      searchPlaceholder="Certificaciones"
      searchTriggerLabel="Abrir búsqueda"
      searchCloseLabel="Cerrar búsqueda"
      menuLabel="Abrir menú"
      menuTitle="Capítulo"
      utility={storyUtility("es")}
    />
  ),
  parameters: { layout: "fullscreen" },
};

/** English chapter header with the same destinations. */
export const English: Story = {
  render: () => (
    <HeaderDemo
      homeHref="#home"
      logoSrc={chapterSpainLockupLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      skipLabel="Skip to content"
      skipHref="#content"
      navLabel="Main"
      items={englishItems}
      searchLabel="Search"
      searchSubmitLabel="Search"
      searchGuidance={searchGuidanceCopy.en}
      searchPlaceholder="Certifications"
      searchTriggerLabel="Open search"
      searchCloseLabel="Close search"
      menuLabel="Open menu"
      menuTitle="Chapter"
      utility={storyUtility("en")}
    />
  ),
  parameters: { layout: "fullscreen" },
};

/** Sticky card: stays in flow, so the page needs no top offset. Scroll to see it stick. */
export const Sticky: Story = {
  render: () => (
    <div className="flex min-h-screen flex-col gap-4 p-4 text-sm text-foreground">
      <SiteHeader
        sticky
        homeHref="#inicio"
        logoSrc={chapterSpainLockupLogoSrc}
        logoAlt={chapterSpainLogoAlt}
        skipLabel="Saltar al contenido"
        skipHref="#contenido"
        navLabel="Principal"
        items={spanishItems}
        searchLabel="Buscar"
        searchSubmitLabel="Buscar"
        searchGuidance={searchGuidanceCopy.es}
        searchPlaceholder="Certificaciones"
        searchTriggerLabel="Abrir búsqueda"
        searchCloseLabel="Cerrar búsqueda"
        menuLabel="Abrir menú"
        menuTitle="Capítulo"
        utility={storyUtility("es")}
      />
      <main id="contenido" className="flex flex-col gap-4">
        {Array.from({ length: 40 }, (_, index) => (
          <p key={index}>Bloque de contenido {index + 1}</p>
        ))}
      </main>
    </div>
  ),
  parameters: { layout: "fullscreen" },
};

const stripCopy = {
  es: {
    skipLabel: "Saltar al contenido",
    skipHref: "#contenido",
    navLabel: "Principal",
    searchLabel: "Buscar",
    searchSubmitLabel: "Buscar",
    searchPlaceholder: "Certificaciones",
    searchTriggerLabel: "Abrir búsqueda",
    searchCloseLabel: "Cerrar búsqueda",
    menuLabel: "Abrir menú",
    menuTitle: "Capítulo",
    registerLabel: "Inscríbete al examen",
    stripSearchLabel: "Abrir búsqueda",
    signInLabel: "Acceder",
    currencyLabel: "Moneda",
    cartLabel: "Carrito",
    cartTitle: "Tu mini carrito",
    cartCloseLabel: "Cerrar",
    cartEmptyLine: "Tu carrito está vacío.",
    cartEmptyHeadline: "Empieza tu recorrido con las recomendaciones de ISC2",
    cartSuggestedLabel: "Enlaces sugeridos",
    idle: "Sin acciones todavía.",
    searchOpened: "Búsqueda abierta.",
    cartOpened: "Carrito abierto.",
  },
  en: {
    skipLabel: "Skip to content",
    skipHref: "#content",
    navLabel: "Main",
    searchLabel: "Search",
    searchSubmitLabel: "Search",
    searchPlaceholder: "Certifications",
    searchTriggerLabel: "Open search",
    searchCloseLabel: "Close search",
    menuLabel: "Open menu",
    menuTitle: "Chapter",
    registerLabel: "Register for exam",
    stripSearchLabel: "Open search",
    signInLabel: "Sign in",
    currencyLabel: "Currency",
    cartLabel: "Cart",
    cartTitle: "Your Minicart",
    cartCloseLabel: "Close",
    cartEmptyLine: "Your cart is empty.",
    cartEmptyHeadline: "Start Your Journey with ISC2 recommendations",
    cartSuggestedLabel: "Suggested Links",
    idle: "No actions yet.",
    searchOpened: "Search opened.",
    cartOpened: "Cart opened.",
  },
} as const;

const cartLinks = {
  es: [
    { label: "Certified in Cybersecurity - CC", href: "#cc" },
    {
      label: "CISSP – La principal certificación de ciberseguridad del mundo",
      href: "#cissp",
    },
    {
      label: "SSCP – La principal certificación de administración de seguridad",
      href: "#sscp",
    },
    { label: "Obtener ayuda", href: "#help" },
    { label: "Comunidad de capítulos de ISC2", href: "#community" },
  ],
  en: [
    { label: "Certified in Cybersecurity - CC", href: "#cc" },
    {
      label: "CISSP – The Worlds Premier Cybersecurity Certification",
      href: "#cissp",
    },
    {
      label: "SSCP – The Premier Security Administrator Certification",
      href: "#sscp",
    },
    { label: "Get Help", href: "#help" },
    { label: "ISC2 Chapters Community", href: "#community" },
  ],
} as const;

function UtilityDemo({
  locale = "es",
  cartDisabled = false,
  withMiniCart = false,
  widthClass = "",
}: {
  locale?: keyof typeof stripCopy;
  cartDisabled?: boolean;
  withMiniCart?: boolean;
  widthClass?: string;
}) {
  const copy = stripCopy[locale];
  const items = locale === "es" ? spanishItems : englishItems;
  const [currency, setCurrency] = useState("usd");
  const [log, setLog] = useState(copy.idle);
  const utility: SiteHeaderUtility = {
    registerLink: { label: copy.registerLabel, href: "#register" },
    searchLabel: copy.stripSearchLabel,
    onSearchOpen: () => setLog(copy.searchOpened),
    signInLink: { label: copy.signInLabel, href: "#sign-in" },
    currencyLabel: copy.currencyLabel,
    currency,
    currencyOptions: storyCurrencyOptions,
    onCurrencyChange: (next) => {
      setCurrency(next);
      setLog(`${copy.currencyLabel}: ${next}`);
    },
    cartLabel: copy.cartLabel,
    cartDisabled,
    onCartOpen: () => setLog(copy.cartOpened),
  };
  return (
    <div className={`relative pt-28 ${widthClass}`}>
      <SiteHeader
        homeHref="#inicio"
        logoSrc={chapterSpainLockupLogoSrc}
        logoAlt={chapterSpainLogoAlt}
        skipLabel={copy.skipLabel}
        skipHref={copy.skipHref}
        navLabel={copy.navLabel}
        items={items}
        searchLabel={copy.searchLabel}
        searchSubmitLabel={copy.searchSubmitLabel}
        searchGuidance={searchGuidanceCopy[locale]}
        searchPlaceholder={copy.searchPlaceholder}
        searchTriggerLabel={copy.searchTriggerLabel}
        searchCloseLabel={copy.searchCloseLabel}
        menuLabel={copy.menuLabel}
        menuTitle={copy.menuTitle}
        utility={utility}
        miniCart={
          withMiniCart
            ? {
                title: copy.cartTitle,
                closeLabel: copy.cartCloseLabel,
                emptyLine: copy.cartEmptyLine,
                emptyHeadline: copy.cartEmptyHeadline,
                suggestedLabel: copy.cartSuggestedLabel,
                suggestedLinks: cartLinks[locale],
              }
            : undefined
        }
      />
      <main id={copy.skipHref.slice(1)} className="p-4 text-sm text-foreground">
        {log}
      </main>
    </div>
  );
}

/** The dark utility strip above the card, with a live currency picker. */
export const UtilityStrip: Story = {
  render: () => <UtilityDemo />,
  parameters: { layout: "fullscreen" },
};

/** The same strip with the English labels the chapter site supplies. */
export const UtilityStripEnglish: Story = {
  render: () => <UtilityDemo locale="en" />,
  parameters: { layout: "fullscreen" },
};

/** The strip while the cart is busy: the cart button is disabled and announced as busy. */
export const UtilityStripBusyCart: Story = {
  render: () => <UtilityDemo cartDisabled />,
  parameters: { layout: "fullscreen" },
};

const breakpoints = [
  { width: "w-[23.4375rem]", label: "375px" },
  { width: "w-[48rem]", label: "768px" },
  { width: "w-[80rem]", label: "1280px" },
] as const;

/** The strip at the three breakpoints the issue names, in Spanish and English. */
export const UtilityStripBreakpoints: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4">
      {breakpoints.map(({ width, label }) => (
        <div key={label} className="flex flex-col gap-2">
          <p className="text-xs text-muted-foreground">{label}</p>
          <div
            className={`relative overflow-hidden rounded-lg border border-border ${width} max-w-full`}
          >
            <UtilityDemo widthClass="h-64" />
          </div>
          <div
            className={`relative overflow-hidden rounded-lg border border-border ${width} max-w-full`}
          >
            <UtilityDemo locale="en" widthClass="h-64" />
          </div>
        </div>
      ))}
    </div>
  ),
};

/** The mini cart drawer opened from the cart button of the strip. */
export const MiniCart: Story = {
  render: () => <UtilityDemo withMiniCart widthClass="h-[40rem]" />,
  parameters: { layout: "fullscreen" },
};

/** The same drawer already open, for the width, the scroll and the list check. */
export const MiniCartOpen: Story = {
  render: () => <UtilityDemo withMiniCart widthClass="h-[40rem]" />,
  parameters: { layout: "fullscreen" },
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>(
      '[data-slot="site-header-utility-cart"]',
    );
    trigger?.click();
  },
};

/** The mobile navigation panel already open, for the geometry, glyph and divider check. */
export const MobilePanelOpen: Story = {
  render: () => (
    <SiteHeader
      homeHref="#inicio"
      logoSrc={chapterSpainLockupLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      skipLabel="Saltar al contenido"
      skipHref="#contenido"
      navLabel="Principal"
      items={spanishItems}
      searchLabel="Buscar"
      searchSubmitLabel="Buscar"
      searchGuidance={searchGuidanceCopy.es}
      searchTriggerLabel="Abrir búsqueda"
      searchCloseLabel="Cerrar búsqueda"
      menuLabel="Abrir menú"
      menuTitle="Capítulo"
      utility={storyUtility("es")}
    />
  ),
  parameters: { layout: "fullscreen" },
  play: async ({ canvasElement }) => {
    canvasElement
      .querySelector<HTMLButtonElement>('button[aria-label="Abrir menú"]')
      ?.click();
  },
};

/** The wordmark fallback: the same header without a logo source. */
export const WordmarkFallback: Story = {
  render: () => (
    <SiteHeader
      homeHref="#inicio"
      wordmark={chapterSpainLogoAlt}
      skipLabel="Saltar al contenido"
      skipHref="#contenido"
      navLabel="Principal"
      items={spanishItems}
      searchLabel="Buscar"
      searchSubmitLabel="Buscar"
      searchGuidance={searchGuidanceCopy.es}
      searchTriggerLabel="Abrir búsqueda"
      searchCloseLabel="Cerrar búsqueda"
      menuLabel="Abrir menú"
      menuTitle="Capítulo"
      utility={storyUtility("es")}
    />
  ),
  parameters: { layout: "fullscreen" },
};

/** The grouped mega panel closed, for the trigger and the width check. */
export const MegaMenu: Story = {
  render: () => (
    <HeaderDemo
      homeHref="#inicio"
      logoSrc={chapterSpainLockupLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      skipLabel="Saltar al contenido"
      skipHref="#contenido"
      navLabel="Principal"
      items={aboutIsc2Items}
      searchLabel="Buscar"
      searchSubmitLabel="Buscar"
      searchGuidance={searchGuidanceCopy.es}
      searchTriggerLabel="Abrir búsqueda"
      searchCloseLabel="Cerrar búsqueda"
      menuLabel="Abrir menú"
      menuTitle="Capítulo"
      utility={storyUtility("es")}
    />
  ),
  parameters: { layout: "fullscreen" },
};

/** The grouped mega panel already open, for the grid, column and heading check. */
export const MegaMenuOpen: Story = {
  render: () => (
    <HeaderDemo
      homeHref="#inicio"
      logoSrc={chapterSpainLockupLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      skipLabel="Saltar al contenido"
      skipHref="#contenido"
      navLabel="Principal"
      items={aboutIsc2Items}
      searchLabel="Buscar"
      searchSubmitLabel="Buscar"
      searchGuidance={searchGuidanceCopy.es}
      searchTriggerLabel="Abrir búsqueda"
      searchCloseLabel="Cerrar búsqueda"
      menuLabel="Abrir menú"
      menuTitle="Capítulo"
      utility={storyUtility("es")}
    />
  ),
  parameters: { layout: "fullscreen" },
  play: async ({ canvasElement }) => {
    const trigger = [
      ...canvasElement.querySelectorAll<HTMLButtonElement>(
        '[data-slot="nav-dropdown-trigger"]',
      ),
    ].find((button) => button.textContent?.includes("Sobre ISC2"));
    trigger?.click();
  },
};

/** The search panel already open, for the geometry, the guidance row and the scroll check. */
export const SearchOpen: Story = {
  render: () => (
    <HeaderDemo
      homeHref="#inicio"
      logoSrc={chapterSpainLockupLogoSrc}
      logoAlt={chapterSpainLogoAlt}
      skipLabel="Saltar al contenido"
      skipHref="#contenido"
      navLabel="Principal"
      items={spanishItems}
      searchLabel="Buscar"
      searchSubmitLabel="Buscar"
      searchPlaceholder="Certificaciones"
      searchTriggerLabel="Abrir búsqueda"
      searchCloseLabel="Cerrar búsqueda"
      searchGuidance={searchGuidanceCopy.es}
      menuLabel="Abrir menú"
      menuTitle="Capítulo"
      utility={storyUtility("es")}
    />
  ),
  parameters: { layout: "fullscreen" },
  play: async ({ canvasElement }) => {
    canvasElement
      .querySelector<HTMLButtonElement>(
        '[data-slot="site-header-search-trigger"]',
      )
      ?.click();
  },
};
