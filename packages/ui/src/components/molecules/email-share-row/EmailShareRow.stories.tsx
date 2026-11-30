import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailShareRow } from "./EmailShareRow";

/**
 * EmailShareRow is a table-safe newsletter share row of generic share URL buttons.
 * Colors come from the email token subset. The row composes EmailButton and does not send mail.
 */
const meta = {
  title: "molecules/EmailShareRow",
  component: EmailShareRow,
  tags: ["autodocs"],
} satisfies Meta<typeof EmailShareRow>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish share row with LinkedIn and X destinations. */
export const Default: Story = {
  args: {
    title: "Compartir",
    items: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
      },
      {
        label: "X",
        href: "https://twitter.com/intent/tweet?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
      },
    ],
  },
};

/** English labels with the same subset colors. */
export const English: Story = {
  args: {
    title: "Share",
    items: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
      },
      {
        label: "X",
        href: "https://twitter.com/intent/tweet?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
      },
    ],
  },
};

/** Share buttons without a title row. */
export const WithoutTitle: Story = {
  args: {
    items: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
      },
    ],
  },
};
