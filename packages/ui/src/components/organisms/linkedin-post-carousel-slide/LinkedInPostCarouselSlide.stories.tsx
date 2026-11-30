import type { Meta, StoryObj } from "@storybook/react-vite";
import { LinkedInPostCarouselSlide } from "./LinkedInPostCarouselSlide";

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640'%3E%3Crect width='640' height='640' fill='%233f8e44'/%3E%3C/svg%3E";
const logoSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='40'%3E%3Crect width='160' height='40' fill='%23000000'/%3E%3Ctext x='12' y='26' fill='%23ffffff' font-family='Arial, sans-serif' font-size='16'%3EISC2%3C/text%3E%3C/svg%3E";

/**
 * LinkedInPostCarouselSlide composes one carousel slide on LinkedInPostShell.
 * Brand image, logo, slide label, and copy come from the caller. The slide does not publish to LinkedIn.
 */
const meta = {
  title: "organisms/LinkedInPostCarouselSlide",
  component: LinkedInPostCarouselSlide,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof LinkedInPostCarouselSlide>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish copy for the first slide. */
export const Default: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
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
    logoAlt: "ISC2 Chapter Spain",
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
    logoAlt: "ISC2 Chapter Spain",
    slideLabel: "2 / 3",
    title: "Próximo encuentro",
  },
};
