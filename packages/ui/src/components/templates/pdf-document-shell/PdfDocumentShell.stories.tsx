import type { Meta, StoryObj } from "@storybook/react-vite";
import { PdfDocumentShell } from "./PdfDocumentShell";
import type { PdfDocumentFormat } from "./types";

/** Playground knob; the three regions stay fixed fixtures. */
type PdfDocumentShellPlaygroundArgs = {
  format: PdfDocumentFormat;
};

const formatOptions = [
  "a4",
  "letter",
] as const satisfies readonly PdfDocumentFormat[];

/**
 * PdfDocumentShell frames one page as a proportion and three regions.
 * The shell has no document copy and does not render a file.
 */
const meta = {
  title: "templates/PdfDocumentShell",
  component: PdfDocumentShell,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: {
      include: ["format"],
    },
  },
  args: {
    format: "a4",
  },
  argTypes: {
    format: {
      control: "select",
      options: [...formatOptions],
      description: "Page proportion. A4 is the ISO sheet, Letter the US sheet.",
    },
    id: { table: { disable: true } },
    bodyId: { table: { disable: true } },
    header: { table: { disable: true } },
    body: { table: { disable: true } },
    footer: { table: { disable: true } },
    className: { table: { disable: true } },
  },
} satisfies Meta<PdfDocumentShellPlaygroundArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

function SlotMark() {
  return <div className="min-h-16 w-full flex-1 bg-muted" />;
}

/** Args-driven playground for Controls. Region trees stay fixture blocks. */
export const Playground: Story = {
  render: ({ format }) => (
    <PdfDocumentShell
      id="document"
      bodyId="content"
      format={format}
      header={<SlotMark />}
      body={<SlotMark />}
      footer={<SlotMark />}
    />
  ),
};

/** A4 page with header, body, and footer and no words in them. */
export const Empty: Story = {
  render: () => (
    <PdfDocumentShell
      id="document"
      bodyId="content"
      header={<SlotMark />}
      body={<SlotMark />}
      footer={<SlotMark />}
    />
  ),
};

/** US Letter page with header, body, and footer and no words in them. */
export const Letter: Story = {
  render: () => (
    <PdfDocumentShell
      id="document"
      bodyId="content"
      format="letter"
      header={<SlotMark />}
      body={<SlotMark />}
      footer={<SlotMark />}
    />
  ),
};

/** Body only. Header and footer stay omitted. */
export const Body: Story = {
  render: () => (
    <PdfDocumentShell id="document" bodyId="content" body={<SlotMark />} />
  ),
};
