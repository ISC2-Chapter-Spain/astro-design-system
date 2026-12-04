import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { EmailBrandedFooter } from "./EmailBrandedFooter";

const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

/**
 * EmailBrandedFooter is a table-safe newsletter footer with logo, unsubscribe, and web version slots.
 * Colors come from the email token subset. The footer does not send mail.
 */
const meta = {
  title: "organisms/EmailBrandedFooter",
  component: EmailBrandedFooter,
  tags: ["autodocs"],
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    unsubscribeHref: "https://www.isc2chapter-spain.com/unsubscribe",
    unsubscribeLabel: "Cancelar suscripción",
    webVersionHref: "https://www.isc2chapter-spain.com/newsletter",
    webVersionLabel: "Ver en el navegador",
    legal: "ISC2 Chapter Spain. Madrid.",
  },
  argTypes: {
    homeHref: {
      control: "text",
      description: "Home destination for the logo",
    },
    logoSrc: {
      control: "text",
      description: "Logo image source URL",
    },
    logoAlt: {
      control: "text",
      description: "Meaningful alt for the logo",
    },
    unsubscribeHref: {
      control: "text",
      description: "Unsubscribe destination",
    },
    unsubscribeLabel: {
      control: "text",
      description: "Unsubscribe link text",
    },
    webVersionHref: {
      control: "text",
      description: "Browser (web version) destination",
    },
    webVersionLabel: {
      control: "text",
      description: "Web version link text",
    },
    legal: {
      control: "text",
      description: "Optional legal line (empty hides it)",
    },
    id: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "homeHref",
        "logoSrc",
        "logoAlt",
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

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ legal, ...args }) => (
    <EmailBrandedFooter {...args} legal={legal || undefined} />
  ),
};

/** Spanish footer with legal line, unsubscribe, and web version. */
export const Default: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    unsubscribeHref: "https://www.isc2chapter-spain.com/unsubscribe",
    unsubscribeLabel: "Cancelar suscripción",
    webVersionHref: "https://www.isc2chapter-spain.com/newsletter",
    webVersionLabel: "Ver en el navegador",
    legal: "ISC2 Chapter Spain. Madrid.",
  },
};

/** English labels with the same subset colors. */
export const English: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    unsubscribeHref: "https://www.isc2chapter-spain.com/unsubscribe",
    unsubscribeLabel: "Unsubscribe",
    webVersionHref: "https://www.isc2chapter-spain.com/newsletter",
    webVersionLabel: "View in browser",
    legal: "ISC2 Chapter Spain. Madrid.",
  },
};

/** Logo and link slots without a legal line. */
export const WithoutLegal: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    unsubscribeHref: "https://www.isc2chapter-spain.com/unsubscribe",
    unsubscribeLabel: "Cancelar suscripción",
    webVersionHref: "https://www.isc2chapter-spain.com/newsletter",
    webVersionLabel: "Ver en el navegador",
  },
};
