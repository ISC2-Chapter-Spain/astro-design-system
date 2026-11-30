import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailNewsList } from "./EmailNewsList";

/**
 * EmailNewsList is a table-safe newsletter news list with bulleted links.
 * Colors come from the email token subset. The list does not send mail.
 */
const meta = {
  title: "molecules/EmailNewsList",
  component: EmailNewsList,
  tags: ["autodocs"],
} satisfies Meta<typeof EmailNewsList>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish news list with a title. */
export const Default: Story = {
  args: {
    title: "Enlaces",
    items: [
      {
        label: "Próximo encuentro",
        href: "https://www.isc2chapter-spain.com/events",
      },
      {
        label: "Guía CISSP",
        href: "https://www.isc2chapter-spain.com/cissp",
      },
    ],
  },
};

/** English labels with the same subset colors. */
export const English: Story = {
  args: {
    title: "Links",
    items: [
      {
        label: "Next meetup",
        href: "https://www.isc2chapter-spain.com/events",
      },
      {
        label: "CISSP guide",
        href: "https://www.isc2chapter-spain.com/cissp",
      },
    ],
  },
};

/** Linked items without a title row. */
export const WithoutTitle: Story = {
  args: {
    items: [
      {
        label: "Próximo encuentro",
        href: "https://www.isc2chapter-spain.com/events",
      },
    ],
  },
};
