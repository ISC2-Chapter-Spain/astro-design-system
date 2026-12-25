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
 *
 * The component has exactly one presentation: the masthead inside the
 * newsletter shell, shown by the single `InNewsletterShell` story below.
 */
const meta = {
  title: "organisms/EmailBrandedHeader",
  component: EmailBrandedHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
} satisfies Meta<typeof EmailBrandedHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The only variant of EmailBrandedHeader: the masthead inside the newsletter
 * column rendered by EmailNewsletterShell, with the configured title and the
 * shell's dark footer under the body.
 */
export const InNewsletterShell: Story = {
  render: () => (
    <EmailNewsletterShell
      id="newsletter"
      mainId="content"
      title="Boletín"
      unsubscribeHref="https://www.isc2chapter-spain.com/unsubscribe"
      unsubscribeLabel="Cancelar suscripción"
      webVersionHref="https://www.isc2chapter-spain.com/newsletter"
      webVersionLabel="Ver en el navegador"
      legal="ISC2 Chapter Spain. Madrid."
      main={<div className="min-h-16 w-full bg-muted" />}
    />
  ),
};
