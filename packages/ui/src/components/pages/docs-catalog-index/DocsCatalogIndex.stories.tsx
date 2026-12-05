import type { Meta, StoryObj } from "@storybook/react-vite";
import type { DocsCatalogIndexLocale } from "./copy";
import { DocsCatalogIndex } from "./DocsCatalogIndex";

const localeOptions = [
  "es",
  "en",
] as const satisfies readonly DocsCatalogIndexLocale[];

/**
 * DocsCatalogIndex composes the design-system catalog in Spanish or English.
 * The copy is a fixture. The page does not load a CMS.
 */
const meta = {
  title: "pages/DocsCatalogIndex",
  component: DocsCatalogIndex,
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
} satisfies Meta<typeof DocsCatalogIndex>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish catalog index. */
export const Spanish: Story = {
  args: { locale: "es" },
};

/** English catalog index with the same regions. */
export const English: Story = {
  args: { locale: "en" },
};
