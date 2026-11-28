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
  const contact = footer.querySelector('a[href="/contacto"]');
  expect(contact?.textContent).toBe("Contacto");
  (contact as HTMLElement | null)?.focus();
  expect(document.activeElement).toBe(contact);
  await expectNoA11yViolations(footer.outerHTML);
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
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
