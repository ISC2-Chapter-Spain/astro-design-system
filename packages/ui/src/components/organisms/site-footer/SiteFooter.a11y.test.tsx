import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { SiteFooter } from "./SiteFooter";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Site footer did not render.");
  }
  return element as HTMLElement;
}

const icon =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E";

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
  tagline: "Un mundo ciberseguro",
  logoSrc: icon,
  logoAlt: "ISC2 Capítulo de España",
  logoHref: "/",
  sitemap: { label: "Mapa del sitio", href: "/mapa" },
  socialLinks: [{ label: "LinkedIn", href: "/social/linkedin", iconSrc: icon }],
};

test("a named footer can receive focus and has no axe violations", async () => {
  const footer = mount(<SiteFooter {...chapter} />);
  expect(footer.tagName).toBe("FOOTER");
  expect(footer.getAttribute("data-slot")).toBe("site-footer");
  expect(footer.getAttribute("aria-label")).toBe("Pie");
  const groups = [...footer.querySelectorAll("nav")];
  expect(groups.map((group) => group.getAttribute("aria-label"))).toEqual([
    "Capítulo",
    "Legal",
  ]);
  const disclosures = [...footer.querySelectorAll("details")];
  expect(disclosures.map((detail) => detail.hasAttribute("open"))).toEqual([
    false,
    false,
  ]);
  expect([...footer.querySelectorAll("summary")].length).toBe(2);
  expect(
    [...footer.querySelectorAll("summary")].map(
      (summary) => summary.textContent,
    ),
  ).toEqual(["Capítulo", "Legal"]);
  const summary = footer.querySelector("summary");
  summary?.focus();
  expect(document.activeElement).toBe(summary);
  const contact = footer.querySelector('a[href="/contacto"]');
  expect(contact?.textContent).toBe("Contacto");
  (contact as HTMLElement | null)?.focus();
  expect(document.activeElement).toBe(contact);
  const logo = footer.querySelector('img[data-slot="site-footer-logo"]');
  expect(logo?.getAttribute("alt")).toBe("ISC2 Capítulo de España");
  const social = footer.querySelector('a[href="/social/linkedin"]');
  expect(social?.textContent).toBe("LinkedIn");
  await expectNoA11yViolations(footer.outerHTML);
  footer.querySelectorAll("details")[0]?.setAttribute("open", "");
  await expectNoA11yViolations(footer.outerHTML);
});

test("a footer without the optional slots has no axe violations", async () => {
  mount(
    <SiteFooter
      label="Pie"
      groups={chapter.groups}
      legal="Capítulo de España"
    />,
  );
  await expectNoA11yViolations(document.body.innerHTML);
});

test("a link with no accessible name is reported", async () => {
  mount(
    <SiteFooter
      {...chapter}
      groups={[
        {
          label: "Capítulo",
          links: [{ label: "", href: "/vacio" }],
        },
      ]}
    />,
  );
  document.querySelector("details")?.setAttribute("open", "");
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});

test("a network glyph link has a name, hides the glyph, and leaves no unnamed link", async () => {
  const footer = mount(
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
  const links = [...footer.querySelectorAll("a")];
  for (const link of links) {
    const text = (link.textContent ?? "").trim();
    const imageAlt = link.querySelector("img")?.getAttribute("alt") ?? "";
    const name = link.getAttribute("aria-label") ?? (text || imageAlt);
    expect(name, link.getAttribute("href") ?? "").not.toBe("");
    if (link.getAttribute("target") === "_blank") {
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    }
  }
  const social = footer.querySelector(
    'a[href="https://www.linkedin.com/company/94818701/"]',
  );
  expect(social?.textContent).toBe("LinkedIn");
  expect(social?.getAttribute("target")).toBe("_blank");
  expect(social?.getAttribute("rel")).toBe("noopener noreferrer");
  const glyph = social?.querySelector(
    'svg[data-slot="site-footer-social-icon"]',
  );
  expect(glyph?.getAttribute("aria-hidden")).toBe("true");
  expect(glyph?.getAttribute("class")).toBe("h-6 w-6");
  expect(glyph?.querySelector("path")?.getAttribute("fill")).toBe(
    "currentColor",
  );
  expect(glyph?.getAttribute("data-slot")).toBe("site-footer-social-icon");
  await expectNoA11yViolations(footer.outerHTML);
});
