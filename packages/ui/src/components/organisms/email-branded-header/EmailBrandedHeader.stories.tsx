import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { EmailBrandedHeader } from "./EmailBrandedHeader";

const logoSrc = chapterSpainLockupOnDarkLogoSrc;
const logoAlt = chapterSpainLogoAlt;

/**
 * EmailBrandedHeader is a table-safe newsletter masthead with a logo slot.
 * The fill and title color come from the email token subset. The header does not send mail.
 */
const meta = {
  title: "organisms/EmailBrandedHeader",
  component: EmailBrandedHeader,
  tags: ["autodocs"],
} satisfies Meta<typeof EmailBrandedHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish masthead with a named logo and title. */
export const Default: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    title: "Boletín",
  },
};

/** English title with the same subset colors. */
export const English: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    title: "Newsletter",
  },
};

/** Logo only, without a title row. */
export const LogoOnly: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
  },
};
