import type { Meta, StoryObj } from "@storybook/react-vite";
import type { InsightsIndexDemoLocale } from "./copy";
import { InsightsIndexDemo } from "./InsightsIndexDemo";

const localeOptions = [
  "es",
  "en",
] as const satisfies readonly InsightsIndexDemoLocale[];

/**
 * InsightsIndexDemo composes the chapter news listing in Spanish or English.
 * Seven teaser cards come from the fixture copy and render through InsightCard.
 */
const meta = {
  title: "pages/InsightsIndexDemo",
  component: InsightsIndexDemo,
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
} satisfies Meta<typeof InsightsIndexDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish news listing. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English news listing with the same card count. */
export const English: Story = {
  args: { locale: "en" },
};
