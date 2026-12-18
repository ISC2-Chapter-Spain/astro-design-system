import type { Meta, StoryObj } from "@storybook/react-vite";
import type { InsightsArticleDemoLocale } from "./copy";
import { InsightsArticleDemo } from "./InsightsArticleDemo";

const localeOptions = [
  "es",
  "en",
] as const satisfies readonly InsightsArticleDemoLocale[];

/**
 * InsightsArticleDemo composes one chapter article in Spanish or English.
 * Six sections of fixture copy render inside Prose, with cover, metadata and neighbouring links.
 */
const meta = {
  title: "pages/InsightsArticleDemo",
  component: InsightsArticleDemo,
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
} satisfies Meta<typeof InsightsArticleDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish article with six sections. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English article with the same section count. */
export const English: Story = {
  args: { locale: "en" },
};
