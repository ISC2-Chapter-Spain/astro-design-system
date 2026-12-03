import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailPostCard } from "./EmailPostCard";

const imageSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='480' height='240'%3E%3Crect width='480' height='240' fill='%233f8e44'/%3E%3Ctext x='24' y='128' fill='%23000000' font-family='Arial, sans-serif' font-size='24'%3EStory%3C/text%3E%3C/svg%3E";

/**
 * EmailPostCard is a table-safe newsletter story card with image, title, excerpt, and CTA.
 * Colors come from the email token subset. The card composes EmailButton and does not send mail.
 */
const meta = {
  title: "molecules/EmailPostCard",
  component: EmailPostCard,
  tags: ["autodocs"],
  args: {
    imageSrc,
    imageAlt: "Encuentro del capítulo",
    title: "Próximo encuentro",
    excerpt: "Únete al siguiente evento del capítulo en Madrid.",
    href: "https://www.isc2chapter-spain.com/events",
    ctaLabel: "Leer más",
  },
  argTypes: {
    imageSrc: {
      control: "text",
      description: "Story image source URL",
    },
    imageAlt: {
      control: "text",
      description: "Meaningful alt for the story image",
    },
    title: {
      control: "text",
      description: "Story title",
    },
    excerpt: {
      control: "text",
      description: "Short excerpt under the title",
    },
    href: {
      control: "text",
      description: "Destination for the image link and the CTA",
    },
    ctaLabel: {
      control: "text",
      description: "CTA label",
    },
    id: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: ["imageSrc", "imageAlt", "title", "excerpt", "href", "ctaLabel"],
    },
  },
} satisfies Meta<typeof EmailPostCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {};

/** Spanish story card with a named image and CTA. */
export const Default: Story = {
  args: {
    imageSrc,
    imageAlt: "Encuentro del capítulo",
    title: "Próximo encuentro",
    excerpt: "Únete al siguiente evento del capítulo en Madrid.",
    href: "https://www.isc2chapter-spain.com/events",
    ctaLabel: "Leer más",
  },
};

/** English labels with the same subset colors. */
export const English: Story = {
  args: {
    imageSrc,
    imageAlt: "Chapter meetup",
    title: "Next meetup",
    excerpt: "Join the next chapter event in Madrid.",
    href: "https://www.isc2chapter-spain.com/events",
    ctaLabel: "Read more",
  },
};
