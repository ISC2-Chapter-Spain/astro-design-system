import type { Meta, StoryObj } from "@storybook/react-vite";
import { HomeDemo } from "./HomeDemo";

/**
 * HomeDemo composes the chapter homepage in Spanish or English.
 * The copy is a fixture. The page does not load a CMS.
 */
const meta = {
  title: "pages/HomeDemo",
  component: HomeDemo,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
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
