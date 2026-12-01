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
} satisfies Meta<typeof EmailBrandedFooter>;

export default meta;

type Story = StoryObj<typeof meta>;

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
