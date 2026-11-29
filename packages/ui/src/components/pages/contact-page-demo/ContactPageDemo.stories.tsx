import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContactPageDemo } from "./ContactPageDemo";

/**
 * ContactPageDemo composes the contact page in Spanish or English.
 * Submit keeps the message in the browser. The page does not send it.
 */
const meta = {
  title: "pages/ContactPageDemo",
  component: ContactPageDemo,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ContactPageDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish contact page. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English contact page with the same fields. */
export const English: Story = {
  args: { locale: "en" },
};
