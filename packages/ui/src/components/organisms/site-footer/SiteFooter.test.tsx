// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { chapterSpainLogoAlt } from "../../../assets/brand/logo-src";
import { CertificationQuizDemo } from "../../pages/certification-quiz-demo";
import { ContactPageDemo } from "../../pages/contact-page-demo";
import { HomeDemo } from "../../pages/home-demo";
import { LinkedInPostGallery } from "../../pages/linkedin-post-gallery";
import { PdfSampleDocument } from "../../pages/pdf-sample-document";
import { SiteFooter } from "./SiteFooter";

const chapter = {
  label: "Pie",
  groups: [
    {
      label: "Capítulo",
      links: [
        { label: "Inicio", href: "/" },
        { label: "Contacto", href: "/contacto" },
      ],
    },
    {
      label: "Legal",
      links: [
        { label: "Privacidad", href: "/privacidad" },
        { label: "Aviso legal", href: "/aviso" },
      ],
    },
  ],
  legal: "Capítulo de España",
} as const;

const appleTouchIcon =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E";

const full = {
  ...chapter,
  tagline: "Un mundo ciberseguro",
  logoSrc: appleTouchIcon,
  logoAlt: "ISC2 Capítulo de España",
  logoHref: "/",
  sitemap: { label: "Mapa del sitio", href: "/mapa" },
  socialLinks: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/94818701/",
      network: "linkedin",
    },
    { label: "Partner", href: "/social/partner", iconSrc: appleTouchIcon },
  ],
} as const;

test("wears the dark band, the brand lockup, the tagline and the disclosure groups", () => {
  const html = renderToStaticMarkup(<SiteFooter {...full} />);
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toMatch(
    /<footer(?=[^>]*aria-label="Pie")(?=[^>]*w-full)(?=[^>]*bg-foreground)(?=[^>]*text-background)[^>]*>/,
  );
  expect(html).toMatch(
    /<a(?=[^>]*href="\/")(?=[^>]*focus-visible:ring-background)[^>]*>\s*<img/,
  );
  expect(html).toMatch(
    /<img(?=[^>]*data-slot="site-footer-logo")(?=[^>]*alt="ISC2 Capítulo de España")(?=[^>]*h-10)(?=[^>]*w-auto)[^>]*\/>/,
  );
  expect(html).toContain(">Un mundo ciberseguro<");
});

test("keeps every group a navigation landmark with a closed disclosure", () => {
  const html = renderToStaticMarkup(<SiteFooter {...full} />);
  expect(html.match(/<nav /g)?.length).toBe(2);
  expect(html).toContain('aria-label="Capítulo"');
  expect(html).toContain('aria-label="Legal"');
  expect(html.match(/<details class="group">/g)?.length).toBe(2);
  expect(html).not.toMatch(/<details[^>]*open/);
  expect(html.match(/<summary /g)?.length).toBe(2);
  expect(html).toMatch(/<summary[^>]*>.*?<span>Capítulo<\/span>/);
  expect(html).toMatch(
    /<a(?=[^>]*href="\/contacto")(?=[^>]*text-background)(?=[^>]*hover:text-background\/80)(?=[^>]*focus-visible:ring-background)[^>]*>Contacto<\/a>/,
  );
  expect(html).toMatch(/<a(?=[^>]*href="\/aviso")[^>]*>Aviso legal<\/a>/);
});

function classTokens(tag: string): string[] {
  const match = tag.match(/class="([^"]*)"/);
  return match ? match[1].split(" ") : [];
}

test("leaves every footer link without an underline", () => {
  const html = renderToStaticMarkup(<SiteFooter {...full} />);
  const anchors = [...html.matchAll(/<a [^>]*>/g)].map((match) => match[0]);
  expect(anchors.length).toBe(8);
  for (const anchor of anchors) {
    const tokens = classTokens(anchor);
    expect(tokens).not.toContain("underline");
    expect(tokens).toContain("underline-offset-4");
  }
});

test("renders every footer link and image through the atoms", () => {
  const html = renderToStaticMarkup(<SiteFooter {...full} />);
  const anchors = [...html.matchAll(/<a [^>]*>/g)].map((match) => match[0]);
  for (const anchor of anchors) {
    expect(anchor).toContain('data-slot="link"');
    expect(anchor).toContain("transition-colors");
  }
  const brand = anchors.find((anchor) => anchor.includes('href="/"'));
  expect(classTokens(brand ?? "")).toEqual(
    expect.arrayContaining(["flex!", "focus-visible:ring-background!"]),
  );
  const social = anchors.filter((anchor) => anchor.includes('target="_blank"'));
  expect(social.length).toBe(2);
  for (const anchor of social) {
    expect(classTokens(anchor)).toEqual(
      expect.arrayContaining([
        "rounded-full!",
        "text-inherit!",
        "focus-visible:ring-background!",
      ]),
    );
  }
  const logo =
    html.match(/<img[^>]*data-slot="site-footer-logo"[^>]*>/)?.[0] ?? "";
  expect(classTokens(logo)).toEqual(
    expect.arrayContaining([
      "block",
      "max-w-full",
      "h-10",
      "w-auto",
      "max-w-none!",
    ]),
  );
  expect(logo).toContain('alt="ISC2 Capítulo de España"');
  const icon =
    html.match(/<img[^>]*data-slot="site-footer-social-icon"[^>]*>/)?.[0] ?? "";
  expect(classTokens(icon)).toEqual(
    expect.arrayContaining([
      "block",
      "max-w-full",
      "h-6",
      "w-6",
      "max-w-none!",
    ]),
  );
  expect(icon).toContain('alt=""');
});

test("the footer ships no raw anchor and no raw image", () => {
  const source = readFileSync(
    path.join(
      path.dirname(new URL(import.meta.url).pathname),
      "SiteFooter.tsx",
    ),
    "utf8",
  );
  expect(source).not.toMatch(/<a[\s>]/);
  expect(source).not.toMatch(/<img[\s>]/);
  expect(source).toContain('from "../../atoms/link"');
  expect(source).toContain('from "../../atoms/image"');
});

test("separates the groups band from the legal band and closes with social links", () => {
  const html = renderToStaticMarkup(<SiteFooter {...full} />);
  expect(html).toContain("border-y");
  expect(html).toContain("border-background/20");
  expect(html).toContain(">Capítulo de España<");
  expect(html).toMatch(/<a(?=[^>]*href="\/mapa")[^>]*>Mapa del sitio<\/a>/);
  expect(html.match(/<li>/g)?.length).toBe(6);
  expect(html).toMatch(
    /<a(?=[^>]*href="https:\/\/www\.linkedin\.com\/company\/94818701\/")(?=[^>]*target="_blank")(?=[^>]*rel="noopener noreferrer")[^>]*>\s*<span[^>]*class="sr-only"[^>]*>LinkedIn<\/span>\s*<svg(?=[^>]*data-slot="site-footer-social-icon")(?=[^>]*aria-hidden="true")[^>]*>.*?<path(?=[^>]*fill="currentColor")/,
  );
  expect(html).toMatch(
    /<a(?=[^>]*href="\/social\/partner")(?=[^>]*target="_blank")(?=[^>]*rel="noopener noreferrer")[^>]*>\s*<span[^>]*class="sr-only"[^>]*>Partner<\/span>\s*<img(?=[^>]*data-slot="site-footer-social-icon")(?=[^>]*alt="")/,
  );
  expect(html).not.toContain('aria-label="LinkedIn"');
  expect(html).not.toContain("style=");
});

test("renders only the required slots when the caller omits the optional ones", () => {
  const html = renderToStaticMarkup(<SiteFooter {...chapter} />);
  expect(html).not.toContain("<img");
  expect(html).not.toContain('data-slot="site-footer-logo"');
  expect(html).not.toContain('data-slot="site-footer-social-icon"');
  expect(html.match(/<ul /g)?.length).toBe(2);
  expect(html.match(/<a /g)?.length).toBe(4);
  expect(html).toContain('aria-label="Capítulo"');
  expect(html).toContain(">Capítulo de España<");
  expect(html.match(/<details class="group">/g)?.length).toBe(2);
  expect(html).not.toMatch(/<details[^>]*open/);
});

test("opens one group from its summary and leaves the others closed", () => {
  document.body.innerHTML = renderToStaticMarkup(<SiteFooter {...full} />);
  const disclosures = [...document.querySelectorAll("details")];
  expect(disclosures.map((detail) => detail.open)).toEqual([false, false]);
  const firstSummary = disclosures[0]?.querySelector("summary");
  expect(firstSummary?.textContent).toBe("Capítulo");
  firstSummary?.click();
  expect(disclosures.map((detail) => detail.open)).toEqual([true, false]);
  const first = disclosures[0];
  expect(first?.querySelector('a[href="/contacto"]')?.textContent).toBe(
    "Contacto",
  );
  expect(
    disclosures[1]?.querySelector('a[href="/privacidad"]')?.textContent,
  ).toBe("Privacidad");
  expect(
    first?.querySelector('summary span[aria-hidden="true"]')?.className,
  ).toContain("group-open:rotate-180");
});

test("renders the same footer in English", () => {
  const html = renderToStaticMarkup(
    <SiteFooter
      label="Footer"
      groups={[
        {
          label: "Chapter",
          links: [
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact" },
          ],
        },
        {
          label: "Policies",
          links: [{ label: "Privacy", href: "/privacy" }],
        },
      ]}
      legal="ISC2 Chapter Spain"
      tagline="A safe and secure cyber world"
    />,
  );
  expect(html).toContain('aria-label="Footer"');
  expect(html).toContain('aria-label="Chapter"');
  expect(html).toContain('aria-label="Policies"');
  expect(html).toContain(">Home</a>");
  expect(html).toContain(">Contact</a>");
  expect(html).toContain(">Privacy</a>");
  expect(html).toContain(">ISC2 Chapter Spain<");
  expect(html).toContain(">A safe and secure cyber world<");
  expect(html).not.toContain("Pie");
  expect(html).not.toContain("Capítulo");
  expect(html).not.toContain("Inicio");
  expect(html).not.toContain("Contacto");
  expect(html).not.toContain("Privacidad");
  expect(html).not.toContain("Aviso");
});

test("group headings wear the brand-on-dark token, not the background token", () => {
  const html = renderToStaticMarkup(<SiteFooter {...chapter} />);
  const headings = [...html.matchAll(/<summary[^>]*class="([^"]*)"/g)].map(
    (match) => match[1].split(/\s+/),
  );
  expect(headings.length).toBe(chapter.groups.length);
  for (const names of headings) {
    expect(names).toContain("text-brand-on-dark");
    expect(names).not.toContain("text-background");
  }
});

test("site footer source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "SiteFooter.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Pie|Capítulo|Inicio|Contacto|Privacidad|Aviso|Footer|Home|Privacy|Contact|Policies)["']/,
    );
  }
});

const demoPages = [
  { name: "home", Demo: HomeDemo, es: "/ds/home", en: "/ds/home/en" },
  {
    name: "contact",
    Demo: ContactPageDemo,
    es: "/ds/contact",
    en: "/ds/contact/en",
  },
  {
    name: "quiz",
    Demo: CertificationQuizDemo,
    es: "/ds/quiz",
    en: "/ds/quiz/en",
  },
  {
    name: "linkedin",
    Demo: LinkedInPostGallery,
    es: "/ds/linkedin",
    en: "/ds/linkedin/en",
  },
  { name: "pdf", Demo: PdfSampleDocument, es: "/ds/pdf", en: "/ds/pdf/en" },
] as const;

test("renders the chapter on-dark lockup in the footer of every demo page", () => {
  for (const page of demoPages) {
    for (const [locale, href] of [
      ["es", page.es],
      ["en", page.en],
    ] as const) {
      const html = renderToStaticMarkup(<page.Demo locale={locale} />);
      expect(html, `${page.name}/${locale}`).toMatch(
        new RegExp(
          `<a(?=[^>]*href="${href}")[^>]*>\\s*<img(?=[^>]*data-slot="site-footer-logo")(?=[^>]*alt="${chapterSpainLogoAlt}")`,
        ),
      );
      expect(html, `${page.name}/${locale}`).toMatch(
        /<a(?=[^>]*href="https:\/\/www\.linkedin\.com\/company\/94818701\/")(?=[^>]*target="_blank")(?=[^>]*rel="noopener noreferrer")[^>]*>\s*<span[^>]*class="sr-only"[^>]*>LinkedIn<\/span>\s*<svg(?=[^>]*data-slot="site-footer-social-icon")(?=[^>]*aria-hidden="true")/,
      );
      const socials = [
        ...html.matchAll(/data-slot="site-footer-social-icon"/g),
      ];
      expect(socials, `${page.name}/${locale}`).toHaveLength(1);
      for (const network of [
        "youtube",
        "facebook",
        "twitter.com",
        "instagram",
        "x.com",
      ]) {
        expect(html.toLowerCase(), `${page.name}/${locale}`).not.toContain(
          network,
        );
      }
    }
  }
});

test("a caller-supplied iconSrc still renders, pinned apart from the network glyph", () => {
  const html = renderToStaticMarkup(
    <SiteFooter
      {...chapter}
      socialLinks={[
        { label: "Partner", href: "/social/partner", iconSrc: appleTouchIcon },
      ]}
    />,
  );
  expect(html).toContain('src="data:image/svg+xml');
  expect(html).not.toContain('<svg viewBox="0 0 24 24"');
  expect(html).toContain('<span class="sr-only">Partner</span>');
});

test("the LinkedIn glyph is transparent art drawn in the current text colour", () => {
  const html = renderToStaticMarkup(
    <SiteFooter
      {...chapter}
      socialLinks={[
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/company/94818701/",
          network: "linkedin",
        },
      ]}
    />,
  );
  expect(html).toMatch(
    /<svg(?=[^>]*viewBox="0 0 24 24")(?=[^>]*aria-hidden="true")[^>]*>\s*<path(?=[^>]*fill="currentColor")[^>]*><\/path>\s*<\/svg>/,
  );
  expect(html).not.toMatch(/<rect|<circle|fill="#|fill="white"/);
});

test("the Playground story shows the lockup and RequiredSlotsOnly stays logo-free", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const stories = readFileSync(
    path.join(directory, "SiteFooter.stories.tsx"),
    "utf8",
  );
  const playground = stories.slice(
    stories.indexOf("export const Playground"),
    stories.indexOf("export const Default"),
  );
  expect(playground).toContain("logoSrc={chapterSpainLockupOnDarkLogoSrc}");
  expect(playground).toContain("logoAlt={chapterSpainLogoAlt}");
  expect(playground).toContain("logoHref=");
  const requiredOnly = stories.slice(
    stories.indexOf("export const RequiredSlotsOnly"),
  );
  expect(requiredOnly).not.toContain("logoSrc");
});

test("no demo copy module or footer story names a corporate asset URL", () => {
  const root = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../..",
  );
  const files = [
    "components/organisms/site-footer/SiteFooter.stories.tsx",
    ...demoPages.map(
      (page) =>
        `components/pages/${
          {
            home: "home-demo",
            contact: "contact-page-demo",
            quiz: "certification-quiz-demo",
            linkedin: "linkedin-post-gallery",
            pdf: "pdf-sample-document",
          }[page.name]
        }/copy.ts`,
    ),
  ];
  for (const file of files) {
    const text = readFileSync(path.join(root, file), "utf8");
    expect(text, file).not.toMatch(/isc2\.org|\bcdn\.|https?:\/\/[^"]*logo/i);
  }
});
