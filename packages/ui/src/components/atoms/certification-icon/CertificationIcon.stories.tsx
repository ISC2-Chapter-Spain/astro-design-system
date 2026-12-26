import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { CertificationIcon } from "./CertificationIcon";
import { certificationIconIds } from "./types";

const copy: CSSProperties = {
  color: "var(--foreground)",
  margin: 0,
};

const label: CSSProperties = {
  color: "var(--muted-foreground)",
  fontSize: 12,
  margin: 0,
};

/**
 * CertificationIcon paints the generic certification frame from the base asset
 * geometry: a top-to-bottom face gradient, a diagonal edge gradient on every
 * edge, an inner-face shadow and a base shadow as plain shapes, plus one
 * colored bottom-right fragment per certification. It is decorative and takes
 * no accessible name; name the certification in text next to it.
 */
const meta = {
  title: "atoms/CertificationIcon",
  component: CertificationIcon,
  tags: ["autodocs"],
  args: {
    certification: "cc",
  },
  argTypes: {
    certification: {
      control: "select",
      options: [...certificationIconIds],
      description: "Which certification the fragment paints",
    },
    className: { table: { disable: true } },
    "data-slot": { table: { disable: true } },
  },
} satisfies Meta<typeof CertificationIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. */
export const Default: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <CertificationIcon {...args} className="size-12 shrink-0" />
      <p style={copy}>{(args.certification ?? "cc").toUpperCase()}</p>
    </div>
  ),
};

/** All nine certifications, each painting its own fragment color. */
export const AllCertifications: Story = {
  render: () => (
    <ul className="flex list-none flex-wrap gap-6 p-0">
      {certificationIconIds.map((id) => (
        <li key={id} className="flex flex-col items-center gap-2">
          <CertificationIcon certification={id} className="size-16 shrink-0" />
          <p style={label}>{id.toUpperCase()}</p>
        </li>
      ))}
    </ul>
  ),
};

const surfaces: { label: string; style: CSSProperties }[] = [
  { label: "White surface", style: { background: "var(--background)" } },
  { label: "Dark surface", style: { background: "var(--foreground)" } },
  { label: "Lime band", style: { background: "var(--certification-cc)" } },
  { label: "Blue band", style: { background: "var(--certification-issap)" } },
];

/** The graded frame with its edge and shadows on white, dark and colored surfaces. */
export const OnSurfaces: Story = {
  render: () => (
    <ul className="flex list-none flex-wrap gap-4 p-0">
      {surfaces.map((surface) => (
        <li key={surface.label} className="flex flex-col items-center gap-2">
          <div
            className="flex items-center justify-center p-3"
            style={surface.style}
          >
            <CertificationIcon
              certification="cissp"
              className="size-16 shrink-0"
            />
          </div>
          <p style={label}>{surface.label}</p>
        </li>
      ))}
    </ul>
  ),
};
