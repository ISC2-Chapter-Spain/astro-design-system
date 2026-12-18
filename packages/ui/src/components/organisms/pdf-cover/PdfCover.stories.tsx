import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import type { PdfDocumentFormat } from "../../templates/pdf-document-shell";
import { PdfCover } from "./PdfCover";

const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

const formatOptions = [
  "a4",
  "letter",
] as const satisfies readonly PdfDocumentFormat[];

/**
 * PdfCover renders a cover page on its own page frame.
 * Brand mark, title, subtitle, and optional date come from the caller. The cover does not call a print vendor.
 */
const meta = {
  title: "organisms/PdfCover",
  component: PdfCover,
  tags: ["autodocs"],
  args: {
    format: "a4",
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    title: "Informe anual",
    subtitle: "Capítulo de España",
    date: "2026",
  },
  argTypes: {
    format: {
      control: "select",
      options: [...formatOptions],
      description: "Page proportion",
    },
    homeHref: {
      control: "text",
      description: "Home destination for the brand mark",
    },
    logoSrc: {
      control: "text",
      description: "Chapter logo source URL",
    },
    logoAlt: {
      control: "text",
      description: "Meaningful alt for the logo",
    },
    title: {
      control: "text",
      description: "Cover title",
    },
    subtitle: {
      control: "text",
      description: "Supporting line under the title",
    },
    date: {
      control: "text",
      description: "Optional date line in the footer (empty hides it)",
    },
    id: { table: { disable: true } },
    bodyId: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    controls: {
      include: [
        "format",
        "homeHref",
        "logoSrc",
        "logoAlt",
        "title",
        "subtitle",
        "date",
      ],
    },
  },
} satisfies Meta<typeof PdfCover>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ date, ...args }) => (
    <PdfCover {...args} date={date || undefined} />
  ),
};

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
