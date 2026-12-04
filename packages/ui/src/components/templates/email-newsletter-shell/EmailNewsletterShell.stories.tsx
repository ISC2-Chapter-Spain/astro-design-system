import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailNewsletterShell } from "./EmailNewsletterShell";

/**
 * EmailNewsletterShell frames a newsletter as header, main, and footer rows.
 * The shell has no newsletter copy and does not send the message.
 */
const meta = {
  title: "templates/EmailNewsletterShell",
  component: EmailNewsletterShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof EmailNewsletterShell>;

export default meta;

type Story = StoryObj<typeof meta>;

function SlotMark() {
  return <div className="min-h-16 w-full bg-muted" />;
}

/**
 * Composition-only playground.
 * Slot props are ReactNode fixtures, so Controls are intentionally disabled.
 */
export const Playground: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <EmailNewsletterShell
      id="newsletter"
      mainId="content"
      header={<SlotMark />}
      main={<SlotMark />}
      footer={<SlotMark />}
    />
  ),
};

/** Header, main, and footer with no words in them. */
export const Empty: Story = {
  render: () => (
    <EmailNewsletterShell
      id="newsletter"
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
    <EmailNewsletterShell
      id="newsletter"
      mainId="content"
      main={<SlotMark />}
    />
  ),
};
