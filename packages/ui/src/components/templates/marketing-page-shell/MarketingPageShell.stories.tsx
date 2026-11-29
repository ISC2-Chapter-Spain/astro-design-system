import type { Meta, StoryObj } from "@storybook/react-vite";
import { MarketingPageShell } from "./MarketingPageShell";

/**
 * MarketingPageShell frames a marketing page as header, main, and footer slots.
 * The shell has no chapter copy. Each region comes from the caller.
 */
const meta = {
  title: "templates/MarketingPageShell",
  component: MarketingPageShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof MarketingPageShell>;

export default meta;

type Story = StoryObj<typeof meta>;

function SlotMark() {
  return <div className="min-h-16 w-full flex-1 bg-muted" />;
}

/** Header, main, and footer with no words in them. */
export const Empty: Story = {
  render: () => (
    <MarketingPageShell
      id="page"
      mainId="content"
      header={<SlotMark />}
      main={<SlotMark />}
      footer={<SlotMark />}
    />
  ),
};

/** Main only. Header and footer stay omitted. */
export const Main: Story = {
  render: () => (
    <MarketingPageShell id="page" mainId="content" main={<SlotMark />} />
  ),
};
