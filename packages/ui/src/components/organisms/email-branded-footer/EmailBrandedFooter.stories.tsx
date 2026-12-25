import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailBrandedFooter } from "./EmailBrandedFooter";

/**
 * EmailBrandedFooter is a table-safe newsletter footer with the fixed chapter
 * logo on the dark band, the required legal line and the optional unsubscribe
 * and web version rows. The band is the email subset foreground `#0a0a0a`, the
 * text is background `#ffffff` at 19.8:1, and the logo is the on-dark lockup.
 * The footer does not send mail.
 */
const meta = {
  title: "organisms/EmailBrandedFooter",
  component: EmailBrandedFooter,
  tags: ["autodocs"],
  args: {
    unsubscribeHref: "https://www.isc2chapter-spain.com/unsubscribe",
    unsubscribeLabel: "Cancelar suscripción",
    webVersionHref: "https://www.isc2chapter-spain.com/newsletter",
    webVersionLabel: "Ver en el navegador",
    legal: "ISC2 Chapter Spain. Madrid.",
  },
  argTypes: {
    unsubscribeHref: {
      control: "text",
      description: "Unsubscribe destination; empty hides the row",
    },
    unsubscribeLabel: {
      control: "text",
      description: "Unsubscribe link text; empty hides the row",
    },
    webVersionHref: {
      control: "text",
      description: "Browser (web version) destination; empty hides the row",
    },
    webVersionLabel: {
      control: "text",
      description: "Web version link text; empty hides the row",
    },
    legal: {
      control: "text",
      description: "Required legal line under the logo",
    },
    id: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "unsubscribeHref",
        "unsubscribeLabel",
        "webVersionHref",
        "webVersionLabel",
        "legal",
      ],
    },
  },
} satisfies Meta<typeof EmailBrandedFooter>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls; an emptied pair disappears entirely. */
export const Playground: Story = {
  render: ({
    legal,
    unsubscribeHref,
    unsubscribeLabel,
    webVersionHref,
    webVersionLabel,
  }) => (
    <EmailBrandedFooter
      legal={legal ?? ""}
      {...(unsubscribeHref && unsubscribeLabel
        ? { unsubscribeHref, unsubscribeLabel }
        : {})}
      {...(webVersionHref && webVersionLabel
        ? { webVersionHref, webVersionLabel }
        : {})}
    />
  ),
};

/** Spanish footer with legal line, unsubscribe and web version. */
export const Default: Story = {};

/** English labels on the same dark band. */
export const English: Story = {
  args: {
    unsubscribeLabel: "Unsubscribe",
    webVersionLabel: "View in browser",
  },
};

/** Logo and legal line only: no unsubscribe form and no browser view link. */
export const LegalOnly: Story = {
  render: () => <EmailBrandedFooter legal="ISC2 Chapter Spain. Madrid." />,
};
