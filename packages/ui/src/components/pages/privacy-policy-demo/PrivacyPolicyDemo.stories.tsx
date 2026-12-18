import type { Meta, StoryObj } from "@storybook/react-vite";
import type { PrivacyPolicyDemoLocale } from "./copy";
import { PrivacyPolicyDemo } from "./PrivacyPolicyDemo";

const localeOptions = [
  "es",
  "en",
] as const satisfies readonly PrivacyPolicyDemoLocale[];

/**
 * PrivacyPolicyDemo composes a privacy policy page in Spanish or English.
 * The table of contents and the headings come from one list in the fixture copy.
 */
const meta = {
  title: "pages/PrivacyPolicyDemo",
  component: PrivacyPolicyDemo,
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
} satisfies Meta<typeof PrivacyPolicyDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish privacy policy. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English privacy policy with the same sections. */
export const English: Story = {
  args: { locale: "en" },
};
