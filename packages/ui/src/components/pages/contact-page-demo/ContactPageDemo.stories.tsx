import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContactPageDemo } from "./ContactPageDemo";
import type { ContactPageDemoLocale } from "./copy";

const localeOptions = [
  "es",
  "en",
] as const satisfies readonly ContactPageDemoLocale[];

/**
 * ContactPageDemo composes the contact page in Spanish or English.
 * Submit keeps the message in the browser. The page does not send it.
 */
const meta = {
  title: "pages/ContactPageDemo",
  component: ContactPageDemo,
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
