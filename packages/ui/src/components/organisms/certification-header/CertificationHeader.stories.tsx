import type { Meta, StoryObj } from "@storybook/react-vite";
import { CertificationHeader } from "./CertificationHeader";
import {
  type CertificationId,
  certificationForeground,
  certificationIds,
} from "./types";

const names: Record<CertificationId, string> = {
  cc: "Certified in Cybersecurity (CC)",
  sscp: "Systems Security Certified Practitioner (SSCP)",
  cissp: "Certified Information Systems Security Professional (CISSP)",
  ccsp: "Certified Cloud Security Professional (CCSP)",
  cgrc: "Certified in Governance, Risk and Compliance (CGRC)",
  csslp: "Certified Secure Software Lifecycle Professional (CSSLP)",
  issap: "Information Systems Security Architecture Professional (ISSAP)",
  issep: "Information Systems Security Engineering Professional (ISSEP)",
  issmp: "Information Systems Security Management Professional (ISSMP)",
};

const descriptions: Record<CertificationId, string> = {
  cc: "Entrada a la ciberseguridad para quienes empiezan en el sector.",
  sscp: "Práctica operativa de seguridad en entornos reales.",
  cissp: "El estándar de referencia para profesionales con experiencia.",
  ccsp: "Seguridad en la nube, arquitectura y operación.",
  cgrc: "Gobernanza, riesgo y cumplimiento normativo.",
  csslp: "Seguridad a lo largo del ciclo de vida del software.",
  issap: "Arquitectura de seguridad y diseño de controles.",
  issep: "Ingeniería de sistemas de información seguros.",
  issmp: "Gestión de programas y equipos de seguridad.",
};

const action = {
  actionLabel: "Explorar la certificación",
  actionHref: "https://www.isc2.org/certifications",
};

function story(certification: CertificationId) {
  return {
    args: {
      certification,
      title: names[certification],
      description: descriptions[certification],
      ...action,
    },
  };
}

/**
 * CertificationHeader paints one band in a certification's own color and pairs the
 * foreground with it by contrast: black on CC, SSCP, CSSLP, ISSAP and ISSEP, white on
 * CISSP, CCSP, CGRC and ISSMP. Every string, the certification name included, comes from
 * the caller; the band takes the `certification` prop, never a color.
 */
const meta = {
  title: "organisms/CertificationHeader",
  component: CertificationHeader,
  tags: ["autodocs"],
  args: {
    certification: "cissp",
    title: names.cissp,
    description: descriptions.cissp,
    ...action,
  },
  argTypes: {
    certification: {
      control: "select",
      options: certificationIds,
      description: "Certification whose own color paints the band",
    },
    title: {
      control: "text",
      description: "Certification name rendered as text",
    },
    description: {
      control: "text",
      description: "Supporting line under the name",
    },
    actionLabel: {
      control: "text",
      description: "Page action label",
    },
    actionHref: {
      control: "text",
      description: "Page action target",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "certification",
        "title",
        "description",
        "actionLabel",
        "actionHref",
      ],
    },
  },
} satisfies Meta<typeof CertificationHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const CC: Story = story("cc");

export const SSCP: Story = story("sscp");

export const CISSP: Story = story("cissp");

export const CCSP: Story = story("ccsp");

export const CGRC: Story = story("cgrc");

export const CSSLP: Story = story("csslp");

export const ISSAP: Story = story("issap");

export const ISSEP: Story = story("issep");

export const ISSMP: Story = story("issmp");

/** All nine bands in one frame, to compare the colors and each foreground pair at a glance. */
export const Matrix: Story = {
  render: () => (
    <div className="grid gap-4">
      {certificationIds.map((certification) => (
        <CertificationHeader
          key={certification}
          certification={certification}
          title={names[certification]}
          description={descriptions[certification]}
          {...action}
        />
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `Foreground pairs: ${certificationIds
          .map(
            (certification) =>
              `${certification} ${certificationForeground[certification]}`,
          )
          .join(", ")}.`,
      },
    },
  },
};
