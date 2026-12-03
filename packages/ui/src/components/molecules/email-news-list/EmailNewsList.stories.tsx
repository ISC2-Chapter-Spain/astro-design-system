import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailNewsList } from "./EmailNewsList";

/** Playground knobs; remaining items stay a fixed fixture. */
type EmailNewsListPlaygroundArgs = {
  title: string;
  firstItemLabel: string;
  firstItemHref: string;
};

const secondFixtureItem = {
  label: "Guía CISSP",
  href: "https://www.isc2chapter-spain.com/cissp",
} as const;

/**
 * EmailNewsList is a table-safe newsletter news list with bulleted links.
 * Colors come from the email token subset. The list does not send mail.
 */
const meta = {
  title: "molecules/EmailNewsList",
  component: EmailNewsList,
  tags: ["autodocs"],
  args: {
    title: "Enlaces",
    firstItemLabel: "Próximo encuentro",
    firstItemHref: "https://www.isc2chapter-spain.com/events",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Optional heading above the list (empty hides it)",
    },
    firstItemLabel: {
      control: "text",
      description: "First fixture item label",
    },
    firstItemHref: {
      control: "text",
      description: "First fixture item href",
    },
  },
  parameters: {
    controls: {
      include: ["title", "firstItemLabel", "firstItemHref"],
    },
  },
} satisfies Meta<EmailNewsListPlaygroundArgs>;

export default meta;

type Story = StoryObj<EmailNewsListPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ title, firstItemLabel, firstItemHref }) => (
    <EmailNewsList
      title={title || undefined}
      items={[
        { label: firstItemLabel, href: firstItemHref },
        secondFixtureItem,
      ]}
    />
  ),
};

/** Spanish news list with a title. */
export const Default: Story = {
  render: () => (
    <EmailNewsList
      title="Enlaces"
      items={[
        {
          label: "Próximo encuentro",
          href: "https://www.isc2chapter-spain.com/events",
        },
        {
          label: "Guía CISSP",
          href: "https://www.isc2chapter-spain.com/cissp",
        },
      ]}
    />
  ),
};

/** English labels with the same subset colors. */
export const English: Story = {
  render: () => (
    <EmailNewsList
      title="Links"
      items={[
        {
          label: "Next meetup",
          href: "https://www.isc2chapter-spain.com/events",
        },
        {
          label: "CISSP guide",
          href: "https://www.isc2chapter-spain.com/cissp",
        },
      ]}
    />
  ),
};

/** Linked items without a title row. */
export const WithoutTitle: Story = {
  render: () => (
    <EmailNewsList
      items={[
        {
          label: "Próximo encuentro",
          href: "https://www.isc2chapter-spain.com/events",
        },
      ]}
    />
  ),
};
