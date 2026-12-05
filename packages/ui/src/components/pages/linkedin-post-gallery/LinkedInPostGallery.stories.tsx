import type { Meta, StoryObj } from "@storybook/react-vite";
import type { LinkedInPostGalleryLocale } from "./copy";
import { LinkedInPostGallery } from "./LinkedInPostGallery";

const localeOptions = [
  "es",
  "en",
] as const satisfies readonly LinkedInPostGalleryLocale[];

/**
 * LinkedInPostGallery shows SingleImage and CarouselSlide demos in /ds.
 * The copy is a fixture. The page does not publish to LinkedIn.
 */
const meta = {
  title: "pages/LinkedInPostGallery",
  component: LinkedInPostGallery,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: {
      include: ["locale"],
    },
  },
  args: {
    locale: "es",
  },
  argTypes: {
    locale: {
      control: "select",
      options: [...localeOptions],
      description: "Fixture language. Spanish is the chapter default.",
    },
  },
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
