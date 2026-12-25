import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { EmailBrandedFooter } from "./EmailBrandedFooter";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.querySelector<HTMLElement>(
    '[data-slot="email-branded-footer"]',
  );
  if (!element) {
    throw new Error("EmailBrandedFooter did not render.");
  }
  return element;
}

test("named links and logo can receive focus and have no axe violations", async () => {
  const table = mount(
    <EmailBrandedFooter
      unsubscribeHref="https://www.isc2chapter-spain.com/unsubscribe"
      unsubscribeLabel="Cancelar suscripción"
      webVersionHref="https://www.isc2chapter-spain.com/newsletter"
      webVersionLabel="Ver en el navegador"
      legal="ISC2 Chapter Spain. Madrid."
    />,
  );
  expect(table.tagName).toBe("TABLE");
  expect(table.getAttribute("role")).toBe("presentation");
  expect(table.getAttribute("data-slot")).toBe("email-branded-footer");
  const links = table.querySelectorAll("a");
  expect(links.length).toBe(3);
  const image = table.querySelector("img");
  expect(image?.getAttribute("alt")).toBe("ISC2 Chapter Spain");
  links[0]?.focus();
  expect(document.activeElement).toBe(links[0]);
  links[1]?.focus();
  expect(document.activeElement).toBe(links[1]);
  links[2]?.focus();
  expect(document.activeElement).toBe(links[2]);
  await expectNoA11yViolations(table.outerHTML);
});

test("the legal-only footer keeps the named logo and has no axe violations", async () => {
  const table = mount(
    <EmailBrandedFooter legal="ISC2 Chapter Spain. Madrid." />,
  );
  const links = table.querySelectorAll("a");
  expect(links.length).toBe(1);
  const image = table.querySelector("img");
  expect(image?.getAttribute("alt")).toBe("ISC2 Chapter Spain");
  links[0]?.focus();
  expect(document.activeElement).toBe(links[0]);
  await expectNoA11yViolations(table.outerHTML);
});
