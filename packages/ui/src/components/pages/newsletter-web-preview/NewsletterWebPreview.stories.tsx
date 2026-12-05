import type { Meta, StoryObj } from "@storybook/react-vite";
import type { NewsletterWebPreviewLocale } from "./copy";
import { NewsletterWebPreview } from "./NewsletterWebPreview";

const localeOptions = [
  "es",
  "en",
] as const satisfies readonly NewsletterWebPreviewLocale[];

/**
 * NewsletterWebPreview shows one newsletter in the browser, in Spanish or English.
 * The copy is a fixture. The page does not send the message.
 */
const meta = {
  title: "pages/NewsletterWebPreview",
  component: NewsletterWebPreview,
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
} satisfies Meta<typeof NewsletterWebPreview>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish newsletter preview. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English newsletter preview with the same regions. */
export const English: Story = {
  args: { locale: "en" },
};
