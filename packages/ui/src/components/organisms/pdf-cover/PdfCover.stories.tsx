import type { Meta, StoryObj } from "@storybook/react-vite";
import { PdfCover } from "./PdfCover";

const logoSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='40'%3E%3Crect width='160' height='40' fill='%23000000'/%3E%3Ctext x='12' y='26' fill='%23ffffff' font-family='Arial, sans-serif' font-size='16'%3EISC2%3C/text%3E%3C/svg%3E";

/**
 * PdfCover composes a cover page on PdfDocumentShell.
 * Brand mark, title, subtitle, and optional date come from the caller. The cover does not call a print vendor.
 */
const meta = {
  title: "organisms/PdfCover",
  component: PdfCover,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PdfCover>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish cover with a date line. */
export const Default: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
    title: "Informe anual",
    subtitle: "Capítulo de España",
    date: "2026",
  },
};

/** English cover with the same regions. */
export const English: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
    title: "Annual report",
    subtitle: "ISC2 Chapter Spain",
    date: "2026",
  },
};

/** Cover without a date footer. */
export const WithoutDate: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
    title: "Informe anual",
    subtitle: "Capítulo de España",
  },
};

/** US Letter proportion. */
export const Letter: Story = {
  args: {
    format: "letter",
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
    title: "Annual report",
    subtitle: "ISC2 Chapter Spain",
    date: "2026",
  },
};
