import type { Meta, StoryObj } from "@storybook/react-vite";
import { HeroBanner } from "./HeroBanner";

const placeholderImage =
  "https://placehold.org/700x700/0a0a0a/ffffff?text=Hero";

/**
 * HeroBanner is the general page masthead. It shows a page title and an
 * image, stacked on mobile and bottom-aligned in a row from md.
 * Every string and the image source come from the caller.
 */
const meta = {
  title: "organisms/HeroBanner",
  component: HeroBanner,
  tags: ["autodocs"],
  args: {
    title: "Register for Your Certification Exam",
    imageSrc: placeholderImage,
    imageAlt: "Three happy guys looking at a monitor",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Page title",
    },
    imageSrc: {
      control: "text",
      description: "Image source for the masthead frame",
    },
    imageAlt: {
      control: "text",
      description: "Image alternative text (empty marks it decorative)",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: ["title", "imageSrc", "imageAlt"],
    },
  },
} satisfies Meta<typeof HeroBanner>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Default page masthead with a square desktop image frame. */
export const Default: Story = {
  args: {
    id: "exam-hero",
  },
};

/** Long title wraps inside the text column and never overflows it. */
export const LongTitle: Story = {
  args: {
    id: "exam-hero-long",
    title:
      "CybersecurityCertificationPreparationAndExamRegistrationForChapterMembersAcrossSpain",
  },
};

/** An empty alt marks the image decorative; it has no accessible name. */
export const EmptyAlt: Story = {
  args: {
    id: "exam-hero-decorative",
    imageAlt: "",
  },
};

/** Narrow viewport gallery: the title stacks above the image. */
export const Mobile: Story = {
  globals: { viewport: { value: "mobile1" } },
};

/** Medium viewport gallery: title left, square image right. */
export const Medium: Story = {
  globals: { viewport: { value: "tablet" } },
};
