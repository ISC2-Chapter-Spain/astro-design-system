import type { Meta, StoryObj } from "@storybook/react-vite";
import { CertificationQuizDemo } from "./CertificationQuizDemo";

/**
 * CertificationQuizDemo composes the sample quiz in Spanish or English.
 * The questions are not an official exam. The page does not store the answers.
 */
const meta = {
  title: "pages/CertificationQuizDemo",
  component: CertificationQuizDemo,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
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
