import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { LegalPageShell } from "./LegalPageShell";
import type { LegalPageSection } from "./types";

/**
 * LegalPageShell frames a policy page: title, date line, optional table of contents and a prose body.
 * The caller supplies the headings and the matching section ids.
 */
const meta = {
  title: "templates/LegalPageShell",
  component: LegalPageShell,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: { include: ["title", "updatedLabel", "updatedDate"] },
  },
  args: {
    title: "Política de privacidad",
    updatedLabel: "Última actualización:",
    updatedDate: "1 de enero de 2026",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Page title. Rendered once as the h1.",
    },
    updatedLabel: {
      control: "text",
      description: "Prepared label of the date line.",
    },
    updatedDate: {
      control: "text",
      description: "Prepared date, already formatted by the caller.",
    },
    tocLabel: {
      control: "text",
      description: "Accessible name of the table-of-contents nav.",
    },
    sections: { table: { disable: true } },
    header: { table: { disable: true } },
    footer: { table: { disable: true } },
    children: { table: { disable: true } },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof LegalPageShell>;

export default meta;

type Story = StoryObj<typeof meta>;

const sections: readonly LegalPageSection[] = [
  { id: "datos", label: "Datos que recogemos" },
  { id: "uso", label: "Cómo los usamos" },
  { id: "derechos", label: "Tus derechos" },
];

const body: ReactNode = (
  <>
    <h2 id="datos">Datos que recogemos</h2>
    <p>
      Recogemos los datos que envías en el formulario de contacto y los que el
      navegador registra al visitar la web.
    </p>
    <ul>
      <li>Nombre y dirección de correo.</li>
      <li>Mensaje y fecha de envío.</li>
    </ul>
    <h2 id="uso">Cómo los usamos</h2>
    <p>
      Usamos esos datos solo para responder a tu consulta. Más información en la{" "}
      <a href="#derechos">sección de derechos</a>.
    </p>
    <h2 id="derechos">Tus derechos</h2>
    <p>Puedes pedir el acceso, la rectificación o la supresión de tus datos.</p>
  </>
);

/** Title, date line, table of contents and body. */
export const WithTableOfContents: Story = {
  args: {
    id: "privacy-shell",
    tocLabel: "Contenido de la página",
    sections,
    children: body,
  },
};

/** No sections means no table of contents nav. */
export const WithoutTableOfContents: Story = {
  args: {
    id: "privacy-shell",
    sections: [],
    children: body,
  },
};

/** Date line omitted. */
export const WithoutDate: Story = {
  args: {
    id: "privacy-shell",
    updatedLabel: undefined,
    updatedDate: undefined,
    sections,
    children: body,
  },
};
