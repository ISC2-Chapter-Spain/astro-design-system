import type { Meta, StoryObj } from "@storybook/react-vite";
import { Prose } from "./Prose";

const longFormSample = (
  <>
    <h2>Política de privacidad del capítulo</h2>
    <p>
      El capítulo ISC2 España trata tus datos personales según el Reglamento
      General de Protección de Datos y la normativa española. Esta página
      explica qué datos recogemos, con qué finalidad y durante cuánto tiempo los
      conservamos.
    </p>
    <p>
      Puedes leer el detalle en el <a href="#aviso-legal">aviso legal</a> o
      escribirnos a través del formulario de contacto del capítulo.
    </p>
    <h3>Qué datos recogemos</h3>
    <p>
      Solo pedimos lo necesario para gestionar la pertenencia al capítulo y las
      inscripciones a sus eventos.
    </p>
    <ul>
      <li>Nombre y apellidos de la persona socia.</li>
      <li>Correo electrónico de contacto.</li>
      <li>Certificaciones ISC2 que la persona declara tener.</li>
    </ul>
    <h4>Durante cuánto tiempo</h4>
    <p>
      Conservamos cada dato el tiempo mínimo que exige la finalidad que lo
      justifica:
    </p>
    <ol>
      <li>Un año para las inscripciones a eventos.</li>
      <li>Seis meses para las consultas recibidas por el formulario.</li>
      <li>El plazo legal para la documentación contable del capítulo.</li>
    </ol>
    <blockquote>
      <p>
        Los datos de las personas socias nunca se venden ni se ceden a terceros
        ajenos al capítulo.
      </p>
    </blockquote>
    <p>
      Puedes ejercer tus derechos escribiendo a la junta del capítulo. La junta
      responde en el plazo de un mes, como marca la <em>normativa vigente</em>,
      y puede ampliarlo dos meses más en casos complejos.
    </p>
    <h3>Ejemplo de configuración</h3>
    <p>
      Los ejemplos de código del capítulo se publican con el mismo formato que
      el resto del design system:
    </p>
    <pre>
      <code>{`pnpm tokens:build
pnpm storybook:build`}</code>
    </pre>
    <p>
      Y un fragmento en línea como <code>pnpm tokens:check</code> dentro de un
      párrafo, junto al sello{" "}
      <img alt="Sello del capítulo" src="https://placehold.org/24x24" /> del
      capítulo.
    </p>
    <hr />
    <h3>Plazos por tipo de dato</h3>
    <table>
      <thead>
        <tr>
          <th scope="col">Dato</th>
          <th scope="col">Finalidad</th>
          <th scope="col">Base legal</th>
          <th scope="col">Plazo</th>
          <th scope="col">Destinatario</th>
          <th scope="col">Referencia</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Correo electrónico</td>
          <td>Boletín del capítulo</td>
          <td>Consentimiento</td>
          <td>Hasta la baja</td>
          <td>Proveedor de envío</td>
          <td>ISC2-Chapter-Spain-Newsletter-Reference</td>
        </tr>
        <tr>
          <td>Certificaciones</td>
          <td>Actividades de la comunidad</td>
          <td>Interés legítimo</td>
          <td>Un año</td>
          <td>Ninguno</td>
          <td>ISC2-Chapter-Spain-Certification-Reference</td>
        </tr>
      </tbody>
    </table>
    <figure>
      <img
        alt="Junta del capítulo en un encuentro anual"
        src="https://placehold.org/640x360"
      />
      <figcaption>
        Encuentro anual del capítulo ISC2 España. Imagen de ejemplo.
      </figcaption>
    </figure>
  </>
);

/**
 * Prose is the long-form typography container for article and policy bodies.
 * The caller supplies every element: Prose renders them unchanged and styles them through descendant rules.
 */
const meta = {
  title: "molecules/Prose",
  component: Prose,
  tags: ["autodocs"],
  args: {
    as: "article",
    id: "privacy",
    children: longFormSample,
  },
  argTypes: {
    as: {
      control: "select",
      options: ["div", "article", "section"],
      description: "Wrapper element",
    },
    id: {
      control: "text",
      description: "Anchor target for a table of contents",
    },
    children: { control: false },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    controls: { include: ["as", "id"] },
  },
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Prose>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The full long-form sample: headings, paragraphs, both lists, a quote, a link, code, a rule, a wide table and a figure. */
export const LongForm: Story = {};

/** The default wrapper on a plain div, with a narrow measure for a short notice. */
export const Plain: Story = {
  args: {
    as: "div",
    id: undefined,
    children: (
      <>
        <h3>Nota del capítulo</h3>
        <p>
          El capítulo ISC2 España publica sus avisos en esta sección del design
          system.
        </p>
      </>
    ),
  },
};
