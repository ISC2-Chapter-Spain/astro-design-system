import type { Meta, StoryObj } from "@storybook/react-vite";
import { PdfSampleDocument } from "./PdfSampleDocument";

/**
 * PdfSampleDocument shows PdfCover and PdfContentSection demos in /ds.
 * The copy is a fixture. The page does not call a print vendor.
 */
const meta = {
  title: "pages/PdfSampleDocument",
  component: PdfSampleDocument,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PdfSampleDocument>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish PDF sample. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English PDF sample with the same regions. */
export const English: Story = {
  args: { locale: "en" },
};
