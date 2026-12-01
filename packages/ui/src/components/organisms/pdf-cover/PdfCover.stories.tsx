import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { PdfCover } from "./PdfCover";

const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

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
    logoAlt,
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
    logoAlt,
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
    logoAlt,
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
    logoAlt,
    title: "Annual report",
    subtitle: "ISC2 Chapter Spain",
    date: "2026",
  },
};
