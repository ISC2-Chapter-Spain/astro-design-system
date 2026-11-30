import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailButton } from "./EmailButton";

/**
 * EmailButton is a table-safe newsletter call to action.
 * The fill and text come from the email token subset. The control does not send mail.
 */
const meta = {
  title: "atoms/EmailButton",
  component: EmailButton,
  tags: ["autodocs"],
} satisfies Meta<typeof EmailButton>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish primary CTA on the email subset fill. */
export const Default: Story = {
  args: {
    href: "https://www.isc2chapter-spain.com/ds",
    children: "Ver el evento",
  },
};

/** English label with the same subset colors. */
export const English: Story = {
  args: {
    href: "https://www.isc2chapter-spain.com/ds/en",
    children: "See the event",
  },
};

/** Opens the destination in a new window with a safe rel. */
export const NewWindow: Story = {
  args: {
    href: "https://www.isc2.org",
    target: "_blank",
    children: "ISC2",
  },
};
