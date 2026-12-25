import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailNewsletterShell } from "./EmailNewsletterShell";

const legal = "ISC2 Chapter Spain. Madrid.";

/**
 * EmailNewsletterShell frames a newsletter as masthead, main, and footer rows.
 * The header row renders EmailBrandedHeader and the footer row renders
 * EmailBrandedFooter; the shell has no newsletter copy and does not send the
 * message.
 */
const meta = {
  title: "templates/EmailNewsletterShell",
  component: EmailNewsletterShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    id: "newsletter",
    mainId: "content",
    legal,
  },
} satisfies Meta<typeof EmailNewsletterShell>;

export default meta;

type Story = StoryObj<typeof meta>;

function SlotMark() {
  return <div className="min-h-16 w-full bg-muted" />;
}

/**
 * Masthead title, both footer pairs and the body slot.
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
      title="Boletín"
      unsubscribeHref="https://www.isc2chapter-spain.com/unsubscribe"
      unsubscribeLabel="Cancelar suscripción"
      webVersionHref="https://www.isc2chapter-spain.com/newsletter"
      webVersionLabel="Ver en el navegador"
      legal={legal}
      main={<SlotMark />}
    />
  ),
};

/** Masthead logo and legal line only, with no title and no footer links. */
export const LegalOnly: Story = {
  render: () => <EmailNewsletterShell legal={legal} main={<SlotMark />} />,
};

/** English title and footer links on the same frame. */
export const English: Story = {
  render: () => (
    <EmailNewsletterShell
      title="Newsletter"
      unsubscribeHref="https://www.isc2chapter-spain.com/en/unsubscribe"
      unsubscribeLabel="Unsubscribe"
      webVersionHref="https://www.isc2chapter-spain.com/en/newsletter"
      webVersionLabel="View in browser"
      legal="ISC2 Chapter Spain. Madrid."
      main={<SlotMark />}
    />
  ),
};
