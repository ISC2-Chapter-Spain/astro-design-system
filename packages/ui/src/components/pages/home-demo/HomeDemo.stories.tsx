import type { Meta, StoryObj } from "@storybook/react-vite";
import type { HomeDemoLocale } from "./copy";
import { HomeDemo } from "./HomeDemo";

const localeOptions = ["es", "en"] as const satisfies readonly HomeDemoLocale[];

/**
 * HomeDemo composes the chapter homepage in Spanish or English.
 * The copy is a fixture. The page does not load a CMS.
 */
const meta = {
  title: "pages/HomeDemo",
  component: HomeDemo,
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
} satisfies Meta<typeof HomeDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish chapter homepage. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English chapter homepage with the same regions. */
export const English: Story = {
  args: { locale: "en" },
};
