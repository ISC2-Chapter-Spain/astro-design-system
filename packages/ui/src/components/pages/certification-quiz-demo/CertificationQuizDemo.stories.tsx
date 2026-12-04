import type { Meta, StoryObj } from "@storybook/react-vite";
import { CertificationQuizDemo } from "./CertificationQuizDemo";
import type { CertificationQuizDemoLocale } from "./copy";

const localeOptions = [
  "es",
  "en",
] as const satisfies readonly CertificationQuizDemoLocale[];

/**
 * CertificationQuizDemo composes the sample quiz in Spanish or English.
 * The questions are not an official exam. The page does not store the answers.
 */
const meta = {
  title: "pages/CertificationQuizDemo",
  component: CertificationQuizDemo,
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
} satisfies Meta<typeof CertificationQuizDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish sample quiz. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English sample quiz with the same two questions. */
export const English: Story = {
  args: { locale: "en" },
};
