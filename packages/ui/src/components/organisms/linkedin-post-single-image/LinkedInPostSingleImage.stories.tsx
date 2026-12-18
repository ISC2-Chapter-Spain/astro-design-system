import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { LinkedInPostSingleImage } from "./LinkedInPostSingleImage";

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640'%3E%3Crect width='640' height='640' fill='%233f8e44'/%3E%3C/svg%3E";
const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

/**
 * LinkedInPostSingleImage renders a single-image post on its own square canvas.
 * Brand image, logo, and copy come from the caller. The post does not publish to LinkedIn.
 */
const meta = {
  title: "organisms/LinkedInPostSingleImage",
  component: LinkedInPostSingleImage,
  tags: ["autodocs"],
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt,
    title: "Próximo encuentro",
    description: "Únete al siguiente evento del capítulo en Madrid.",
  },
  argTypes: {
    homeHref: {
      control: "text",
      description: "Home destination for the logo",
    },
    imageSrc: {
      control: "text",
      description: "Full-bleed post image source URL",
    },
    imageAlt: {
      control: "text",
      description: "Meaningful alt for the post image",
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
      description: "Headline in the provisional safe inset",
    },
    description: {
      control: "text",
      description: "Optional supporting line (empty hides it)",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    controls: {
      include: [
        "homeHref",
        "imageSrc",
        "imageAlt",
        "logoSrc",
        "logoAlt",
        "title",
        "description",
      ],
    },
  },
} satisfies Meta<typeof LinkedInPostSingleImage>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ description, ...args }) => (
    <LinkedInPostSingleImage {...args} description={description || undefined} />
  ),
};

/** Spanish copy in the provisional safe inset. */
export const Default: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt,
    title: "Próximo encuentro",
    description: "Únete al siguiente evento del capítulo en Madrid.",
  },
};

/** English copy with the same brand slots. */
export const English: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Chapter meetup in Madrid",
    logoSrc,
    logoAlt,
    title: "Next meetup",
    description: "Join the next chapter event in Madrid.",
  },
};

/** Headline only, without a supporting line. */
export const TitleOnly: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt,
    title: "Próximo encuentro",
  },
};
