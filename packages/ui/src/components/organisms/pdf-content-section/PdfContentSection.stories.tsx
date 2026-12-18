import type { Meta, StoryObj } from "@storybook/react-vite";
import type { PdfDocumentFormat } from "../../templates/pdf-document-shell";
import { PdfContentSection } from "./PdfContentSection";

const formatOptions = [
  "a4",
  "letter",
] as const satisfies readonly PdfDocumentFormat[];

/** Playground knobs; body is mapped text, not a free ReactNode. */
type PdfContentSectionPlaygroundArgs = {
  format: PdfDocumentFormat;
  headerLabel: string;
  heading: string;
  bodyText: string;
  firstBullet: string;
  secondBullet: string;
  pageLabel: string;
};

/**
 * PdfContentSection renders an interior content page on its own page frame.
 * Heading, body slot, and optional bullets come from the caller. The section does not call a print vendor.
 */
const meta = {
  title: "organisms/PdfContentSection",
  component: PdfContentSection,
  tags: ["autodocs"],
  args: {
    format: "a4",
    headerLabel: "ISC2 Chapter Spain",
    heading: "Misión",
    bodyText: "El capítulo reúne a profesionales de la ciberseguridad.",
    firstBullet: "Formación",
    secondBullet: "Comunidad",
    pageLabel: "2",
  },
  argTypes: {
    format: {
      control: "select",
      options: [...formatOptions],
      description: "Page proportion",
    },
    headerLabel: {
      control: "text",
      description: "Optional running header label (empty hides it)",
    },
    heading: {
      control: "text",
      description: "Section heading",
    },
    bodyText: {
      control: "text",
      description: "Body copy mapped to a paragraph (empty hides body)",
    },
    firstBullet: {
      control: "text",
      description: "First bullet (empty omits it)",
    },
    secondBullet: {
      control: "text",
      description: "Second bullet (empty omits it)",
    },
    pageLabel: {
      control: "text",
      description: "Optional page label in the footer (empty hides it)",
    },
  },
  parameters: {
    layout: "fullscreen",
    controls: {
      include: [
        "format",
        "headerLabel",
        "heading",
        "bodyText",
        "firstBullet",
        "secondBullet",
        "pageLabel",
      ],
    },
  },
} satisfies Meta<PdfContentSectionPlaygroundArgs>;

export default meta;

type Story = StoryObj<PdfContentSectionPlaygroundArgs>;

function bulletsFromArgs(firstBullet: string, secondBullet: string) {
  return [firstBullet, secondBullet].filter(Boolean);
}

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({
    format,
    headerLabel,
    heading,
    bodyText,
    firstBullet,
    secondBullet,
    pageLabel,
  }) => {
    const bullets = bulletsFromArgs(firstBullet, secondBullet);
    return (
      <PdfContentSection
        format={format}
        headerLabel={headerLabel || undefined}
        heading={heading}
        body={bodyText ? <p>{bodyText}</p> : undefined}
        bullets={bullets.length > 0 ? bullets : undefined}
        pageLabel={pageLabel || undefined}
      />
    );
  },
};

/** Spanish interior page with bullets. */
export const Default: Story = {
  render: () => (
    <PdfContentSection
      headerLabel="ISC2 Chapter Spain"
      heading="Misión"
      body={<p>El capítulo reúne a profesionales de la ciberseguridad.</p>}
      bullets={["Formación", "Comunidad"]}
      pageLabel="2"
    />
  ),
};

/** English interior page with the same regions. */
export const English: Story = {
  render: () => (
    <PdfContentSection
      headerLabel="ISC2 Chapter Spain"
      heading="Mission"
      body={<p>The chapter brings cybersecurity professionals together.</p>}
      bullets={["Training", "Community"]}
      pageLabel="2"
    />
  ),
};

/** Heading and body only. */
export const BodyOnly: Story = {
  render: () => (
    <PdfContentSection
      heading="Misión"
      body={<p>El capítulo reúne a profesionales de la ciberseguridad.</p>}
    />
  ),
};

/** US Letter proportion. */
export const Letter: Story = {
  render: () => (
    <PdfContentSection
      format="letter"
      headerLabel="ISC2 Chapter Spain"
      heading="Mission"
      body={<p>The chapter brings cybersecurity professionals together.</p>}
      bullets={["Training", "Community"]}
      pageLabel="2"
    />
  ),
};
