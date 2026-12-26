import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { CertificationIcon } from "./CertificationIcon";
import { type CertificationIconProps, certificationIconIds } from "./types";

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
 * The seven steps of the shadcn icon scale the repo already uses through
 * Tailwind utilities. The story arg composes the atom's `className` as
 * `<step> shrink-0`, so the Docs Controls table can switch size without a
 * `className` text field, which the preview hides by policy.
 */
const certificationIconSizeSteps = [
  "size-3",
  "size-4",
  "size-5",
  "size-6",
  "size-8",
  "size-10",
  "size-12",
] as const;

type CertificationIconSizeStep = (typeof certificationIconSizeSteps)[number];

type CertificationIconStoryArgs = CertificationIconProps & {
  size: CertificationIconSizeStep;
};

/**
 * CertificationIcon paints the generic certification frame from the base asset
 * geometry: a top-to-bottom face gradient, a diagonal edge gradient on every
 * edge, an inner-face shadow and a base shadow as plain shapes, plus one
 * colored bottom-right fragment per certification. It is decorative and takes
 * no accessible name; name the certification in text next to it.
 * The size control offers the seven steps of the icon scale and composes the
 * atom's `className` from the selected step; the atom's own default stays
 * `size-6 shrink-0`.
 */
const meta = {
  title: "atoms/CertificationIcon",
  component: CertificationIcon,
  tags: ["autodocs"],
  args: {
    certification: "cc",
    size: "size-6",
  },
  argTypes: {
    certification: {
      control: "select",
      options: [...certificationIconIds],
      description: "Which certification the fragment paints",
    },
    size: {
      control: "select",
      options: [...certificationIconSizeSteps],
      description:
        "Icon size step composed into the atom className as <step> shrink-0",
    },
    className: { table: { disable: true } },
    "data-slot": { table: { disable: true } },
  },
  render: (args) => (
    <div className="flex items-center gap-3">
      <CertificationIcon
        certification={args.certification ?? "cc"}
        data-slot={args["data-slot"]}
        className={`${args.size} shrink-0`}
      />
      <p style={copy}>{(args.certification ?? "cc").toUpperCase()}</p>
    </div>
  ),
} satisfies Meta<CertificationIconStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. */
export const Default: Story = {};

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
