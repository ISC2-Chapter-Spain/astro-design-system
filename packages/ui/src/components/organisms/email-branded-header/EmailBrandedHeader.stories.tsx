import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  chapterSpainLockupOnDarkLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { EmailNewsletterShell } from "../../templates/email-newsletter-shell";
import { EmailBrandedHeader } from "./EmailBrandedHeader";

const logoSrc = chapterSpainLockupOnDarkLogoSrc;
const logoAlt = chapterSpainLogoAlt;

/**
 * EmailBrandedHeader is the newsletter masthead only: a table-safe full-width
 * band with the logo near the left edge and an optional centered title.
 * It is not the brand header of every outgoing message; transactional
 * notifications, form receipts, account mail, and one-off announcements do not
 * use it. The fill and title color come from the email token subset. The header
 * does not send mail.
 */
const meta = {
  title: "organisms/EmailBrandedHeader",
  component: EmailBrandedHeader,
  tags: ["autodocs"],
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt,
    title: "Boletín",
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
    title: {
      control: "text",
      description: "Optional chapter title under the logo (empty hides it)",
    },
    id: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: ["homeHref", "logoSrc", "logoAlt", "title"],
    },
  },
} satisfies Meta<typeof EmailBrandedHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ title, ...args }) => (
    <EmailBrandedHeader {...args} title={title || undefined} />
  ),
};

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

/** Masthead inside the newsletter column rendered by EmailNewsletterShell. */
export const InNewsletterShell: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <EmailNewsletterShell
      id="newsletter"
      mainId="content"
      header={
        <EmailBrandedHeader
          homeHref="https://www.isc2chapter-spain.com"
          logoSrc={logoSrc}
          logoAlt={logoAlt}
          title="Boletín"
        />
      }
      main={<div className="min-h-16 w-full bg-muted" />}
    />
  ),
};
