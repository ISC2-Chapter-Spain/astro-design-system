import type { Meta, StoryObj } from "@storybook/react-vite";
import { PdfDocumentShell } from "./PdfDocumentShell";

/**
 * PdfDocumentShell frames one page as a proportion and three regions.
 * The shell has no document copy and does not render a file.
 */
const meta = {
  title: "templates/PdfDocumentShell",
  component: PdfDocumentShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PdfDocumentShell>;

export default meta;

type Story = StoryObj<typeof meta>;

function SlotMark() {
  return <div className="min-h-16 w-full flex-1 bg-muted" />;
}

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
