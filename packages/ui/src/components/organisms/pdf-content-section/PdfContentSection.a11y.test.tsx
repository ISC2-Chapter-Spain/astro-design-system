import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { PdfContentSection } from "./PdfContentSection";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.querySelector<HTMLElement>(
    '[data-slot="pdf-content-section"]',
  );
  if (!element) {
    throw new Error("PdfContentSection did not render.");
  }
  return element;
}

test("heading, body, and bullets have no axe violations", async () => {
  const root = mount(
    <PdfContentSection
      headerLabel="ISC2 Chapter Spain"
      heading="Misión"
      body={<p>El capítulo reúne a profesionales de la ciberseguridad.</p>}
      bullets={["Formación", "Comunidad"]}
      pageLabel="2"
    />,
  );
  expect(root.getAttribute("data-slot")).toBe("pdf-content-section");
  expect(root.querySelector('[data-slot="pdf-document-shell"]')).not.toBeNull();
  expect(root.querySelectorAll("h1").length).toBe(1);
  expect(root.querySelectorAll("ul").length).toBe(1);
  expect(root.querySelectorAll("li").length).toBe(2);
  await expectNoA11yViolations(root.outerHTML);
});

test("a body-only section has no axe violations", async () => {
  const root = mount(
    <PdfContentSection
      heading="Mission"
      body={<p>The chapter brings cybersecurity professionals together.</p>}
    />,
  );
  expect(root.querySelectorAll("h1").length).toBe(1);
  expect(root.querySelector("ul")).toBeNull();
  await expectNoA11yViolations(root.outerHTML);
});
