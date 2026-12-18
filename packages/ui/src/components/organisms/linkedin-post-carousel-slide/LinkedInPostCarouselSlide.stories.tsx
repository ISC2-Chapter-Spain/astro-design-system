import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { LinkedInPostCarouselSlide } from "./LinkedInPostCarouselSlide";

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640'%3E%3Crect width='640' height='640' fill='%233f8e44'/%3E%3C/svg%3E";
const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

/**
 * LinkedInPostCarouselSlide renders one carousel slide on its own square canvas.
 * Brand image, logo, slide label, and copy come from the caller. The slide does not publish to LinkedIn.
 */
const meta = {
  title: "organisms/LinkedInPostCarouselSlide",
  component: LinkedInPostCarouselSlide,
  tags: ["autodocs"],
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt,
    slideLabel: "1 / 3",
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
      description: "Full-bleed slide image source URL",
    },
    imageAlt: {
      control: "text",
      description: "Meaningful alt for the slide image",
    },
    logoSrc: {
      control: "text",
      description: "Chapter logo source URL",
    },
    logoAlt: {
      control: "text",
      description: "Meaningful alt for the logo",
    },
    slideLabel: {
      control: "text",
      description: "Slide position label such as 1 / 3",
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
        "slideLabel",
        "title",
        "description",
      ],
    },
  },
} satisfies Meta<typeof LinkedInPostCarouselSlide>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ description, ...args }) => (
    <LinkedInPostCarouselSlide
      {...args}
      description={description || undefined}
    />
  ),
};

/** Spanish copy for the first slide. */
export const Default: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt,
    slideLabel: "1 / 3",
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
    slideLabel: "1 / 3",
    title: "Next meetup",
    description: "Join the next chapter event in Madrid.",
  },
};

/** Middle slide without a supporting line. */
export const TitleOnly: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt,
    slideLabel: "2 / 3",
    title: "Próximo encuentro",
  },
};
