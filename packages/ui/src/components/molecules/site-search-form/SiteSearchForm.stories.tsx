import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteSearchForm } from "./SiteSearchForm";

/**
 * SiteSearchForm is the search input row of SiteSearch: a search form with a
 * magnifier submit button and a clear button that appears with a query.
 */
const meta = {
  title: "molecules/SiteSearchForm",
  component: SiteSearchForm,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    placeholder: "Search ISC2...",
    submitLabel: "Search",
    clearLabel: "Clear search query",
  },
  argTypes: {
    placeholder: { control: "text" },
    submitLabel: { control: "text" },
    clearLabel: { control: "text" },
    defaultValue: { control: "text" },
  },
} satisfies Meta<typeof SiteSearchForm>;

export default meta;

type Story = StoryObj<typeof SiteSearchForm>;

/** The empty form: the magnifier submit button is disabled. */
export const Empty: Story = {
  render: (args) => (
    <div className="bg-background p-6 text-foreground">
      <SiteSearchForm {...args} />
    </div>
  ),
};

/** The form with a query: submit is enabled and the clear button is visible. */
export const WithQuery: Story = {
  args: {
    defaultValue: "ISC2",
  },
  render: (args) => (
    <div className="bg-background p-6 text-foreground">
      <SiteSearchForm {...args} />
    </div>
  ),
};

/** The form while the input has focus, showing the primary green focus border. */
export const Focus: Story = {
  args: {
    defaultValue: "ISC2",
  },
  render: (args) => (
    <div className="bg-background p-6 text-foreground">
      <SiteSearchForm {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector<HTMLInputElement>("input");
    input?.focus();
  },
};
