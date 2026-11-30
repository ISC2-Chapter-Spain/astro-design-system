import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailBrandedHeader } from "./EmailBrandedHeader";

const logoSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='40'%3E%3Crect width='160' height='40' fill='%23000000'/%3E%3Ctext x='12' y='26' fill='%23ffffff' font-family='Arial, sans-serif' font-size='16'%3EISC2%3C/text%3E%3C/svg%3E";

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
    logoAlt: "ISC2 Chapter Spain",
    title: "Boletín",
  },
};

/** English title with the same subset colors. */
export const English: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
    title: "Newsletter",
  },
};

/** Logo only, without a title row. */
export const LogoOnly: Story = {
  args: {
    homeHref: "https://www.isc2chapter-spain.com",
    logoSrc,
    logoAlt: "ISC2 Chapter Spain",
  },
};
