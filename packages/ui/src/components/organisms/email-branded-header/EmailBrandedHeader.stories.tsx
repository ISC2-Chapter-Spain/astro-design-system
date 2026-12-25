import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailNewsletterShell } from "../../templates/email-newsletter-shell";
import { EmailBrandedHeader } from "./EmailBrandedHeader";

/**
 * EmailBrandedHeader is the newsletter masthead only: a table-safe full-width
 * band with the chapter lockup near the left edge and an optional centered
 * title. The home href, the on-dark logo asset and its alt are fixed inside the
 * component; `title` is the only content parameter, supplied by the caller
 * because it carries the language. The fill and title color come from the email
 * token subset. The header does not send mail.
 */
const meta = {
  title: "organisms/EmailBrandedHeader",
  component: EmailBrandedHeader,
  tags: ["autodocs"],
  args: {
    title: "Boletín",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Optional chapter title under the logo (empty hides it)",
    },
    id: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: ["title"],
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

/** Spanish masthead with the fixed brand logo and a title. */
export const Default: Story = {
  args: {
    title: "Boletín",
  },
};

/** English title with the same subset colors and the same fixed logo. */
export const English: Story = {
  args: {
    title: "Newsletter",
  },
};

/** Logo only, without a title row. */
export const LogoOnly: Story = {
  args: {},
};

/** Masthead inside the newsletter column rendered by EmailNewsletterShell. */
export const InNewsletterShell: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <EmailNewsletterShell
      id="newsletter"
      mainId="content"
      title="Boletín"
      legal="ISC2 Chapter Spain. Madrid."
      main={<div className="min-h-16 w-full bg-muted" />}
    />
  ),
};
