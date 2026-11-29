import type { Meta, StoryObj } from "@storybook/react-vite";
import { NewsletterWebPreview } from "./NewsletterWebPreview";

/**
 * NewsletterWebPreview shows one newsletter in the browser, in Spanish or English.
 * The copy is a fixture. The page does not send the message.
 */
const meta = {
  title: "pages/NewsletterWebPreview",
  component: NewsletterWebPreview,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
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
