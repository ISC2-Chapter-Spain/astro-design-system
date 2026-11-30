import type { Meta, StoryObj } from "@storybook/react-vite";
import { LinkedInPostGallery } from "./LinkedInPostGallery";

/**
 * LinkedInPostGallery shows SingleImage and CarouselSlide demos in /ds.
 * The copy is a fixture. The page does not publish to LinkedIn.
 */
const meta = {
  title: "pages/LinkedInPostGallery",
  component: LinkedInPostGallery,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof LinkedInPostGallery>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish LinkedIn gallery. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English LinkedIn gallery with the same regions. */
export const English: Story = {
  args: { locale: "en" },
};
