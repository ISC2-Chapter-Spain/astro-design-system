import type { Meta, StoryObj } from "@storybook/react-vite";
import { PdfContentSection } from "./PdfContentSection";

/**
 * PdfContentSection composes an interior content page on PdfDocumentShell.
 * Heading, body slot, and optional bullets come from the caller. The section does not call a print vendor.
 */
const meta = {
  title: "organisms/PdfContentSection",
  component: PdfContentSection,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PdfContentSection>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish interior page with bullets. */
export const Default: Story = {
  args: {
    headerLabel: "ISC2 Chapter Spain",
    heading: "Misión",
    body: <p>El capítulo reúne a profesionales de la ciberseguridad.</p>,
    bullets: ["Formación", "Comunidad"],
    pageLabel: "2",
  },
};

/** English interior page with the same regions. */
export const English: Story = {
  args: {
    headerLabel: "ISC2 Chapter Spain",
    heading: "Mission",
    body: <p>The chapter brings cybersecurity professionals together.</p>,
    bullets: ["Training", "Community"],
    pageLabel: "2",
  },
};

/** Heading and body only. */
export const BodyOnly: Story = {
  args: {
    heading: "Misión",
    body: <p>El capítulo reúne a profesionales de la ciberseguridad.</p>,
  },
};

/** US Letter proportion. */
export const Letter: Story = {
  args: {
    format: "letter",
    headerLabel: "ISC2 Chapter Spain",
    heading: "Mission",
    body: <p>The chapter brings cybersecurity professionals together.</p>,
    bullets: ["Training", "Community"],
    pageLabel: "2",
  },
};
