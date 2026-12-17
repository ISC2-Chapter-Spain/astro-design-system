import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Prose } from "./Prose";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  // React hoists an image preload link ahead of the markup, so select the container by slot.
  const element = document.body.querySelector("[data-slot='prose']");
  if (!element) {
    throw new Error("Prose did not render.");
  }
  return element as HTMLElement;
}

const sample = (
  <>
    <h2>Política de privacidad</h2>
    <p>
      El capítulo trata tus datos personales según el RGPD y la normativa
      española. Consulta la <a href="/aviso-legal">guía del capítulo</a>.
    </p>
    <h3>Qué datos recogemos</h3>
    <ul>
      <li>Nombre y correo de contacto.</li>
      <li>Preferencias de certificación.</li>
    </ul>
    <h4>Durante cuánto tiempo</h4>
    <ol>
      <li>Un año para las inscripciones.</li>
      <li>Seis meses para las consultas.</li>
    </ol>
    <blockquote>
      <p>Los datos nunca se venden a terceros.</p>
    </blockquote>
    <pre>
      <code>pnpm tokens:build</code>
    </pre>
    <hr />
    <table>
      <thead>
        <tr>
          <th scope="col">Dato</th>
          <th scope="col">Finalidad</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Correo</td>
          <td>Enviar el boletín del capítulo.</td>
        </tr>
      </tbody>
    </table>
    <figure>
      <img alt="Sello del capítulo" src="/chapter-seal.svg" />
      <figcaption>Sello del capítulo.</figcaption>
    </figure>
  </>
);

test("the long-form sample has no axe violations", async () => {
  const container = mount(
    <Prose as="article" id="privacy">
      {sample}
    </Prose>,
  );
  const link = container.querySelector("a");
  expect(container.tagName).toBe("ARTICLE");
  expect(container.querySelector("h2")?.textContent).toBe(
    "Política de privacidad",
  );
  expect(link?.getAttribute("href")).toBe("/aviso-legal");
  expect(container.className).toContain("[&_a]:text-primary");
  expect(container.querySelector("table")).not.toBeNull();
  await expectNoA11yViolations(container.outerHTML);
});

test("a link inside prose with no name is reported", async () => {
  const container = mount(
    <Prose>
      <p>
        Texto del capítulo{" "}
        {/* biome-ignore lint/a11y/useAnchorContent: this empty anchor is the link-name failure */}
        <a href="/aviso-legal" /> fin.
      </p>
    </Prose>,
  );
  const violations = await axeViolations(container.outerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
