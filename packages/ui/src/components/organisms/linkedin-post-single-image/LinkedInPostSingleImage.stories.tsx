import type { Meta, StoryObj } from "@storybook/react-vite";
import { LinkedInPostSingleImage } from "./LinkedInPostSingleImage";

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640'%3E%3Crect width='640' height='640' fill='%233f8e44'/%3E%3C/svg%3E";
const logoSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='40'%3E%3Crect width='160' height='40' fill='%23000000'/%3E%3Ctext x='12' y='26' fill='%23ffffff' font-family='Arial, sans-serif' font-size='16'%3EISC2%3C/text%3E%3C/svg%3E";

/**
 * LinkedInPostSingleImage composes a single-image post on LinkedInPostShell.
 * Brand image, logo, and copy come from the caller. The post does not publish to LinkedIn.
 */
const meta = {
  title: "organisms/LinkedInPostSingleImage",
  component: LinkedInPostSingleImage,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof LinkedInPostSingleImage>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish copy in the provisional safe inset. */
export const Default: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    imageSrc,
    imageAlt: "Encuentro del capítulo en Madrid",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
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
    logoAlt: "ISC2 Chapter Spain",
    title: "Próximo encuentro",
  },
};
