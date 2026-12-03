import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailShareRow } from "./EmailShareRow";
import type { EmailShareRowItem } from "./types";

/** Playground knobs; share destinations stay a fixed fixture. */
type EmailShareRowPlaygroundArgs = {
  title: string;
};

const shareFixtureItems: readonly EmailShareRowItem[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
  },
  {
    label: "X",
    href: "https://twitter.com/intent/tweet?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
  },
];

/**
 * EmailShareRow is a table-safe newsletter share row of generic share URL buttons.
 * Colors come from the email token subset. The row composes EmailButton and does not send mail.
 */
const meta = {
  title: "molecules/EmailShareRow",
  component: EmailShareRow,
  tags: ["autodocs"],
  args: {
    title: "Compartir",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Optional heading above the buttons (empty hides it)",
    },
  },
  parameters: {
    controls: {
      include: ["title"],
    },
  },
} satisfies Meta<EmailShareRowPlaygroundArgs>;

export default meta;

type Story = StoryObj<EmailShareRowPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ title }) => (
    <EmailShareRow title={title || undefined} items={shareFixtureItems} />
  ),
};

/** Spanish share row with LinkedIn and X destinations. */
export const Default: Story = {
  render: () => <EmailShareRow title="Compartir" items={shareFixtureItems} />,
};

/** English labels with the same subset colors. */
export const English: Story = {
  render: () => <EmailShareRow title="Share" items={shareFixtureItems} />,
};

/** Share buttons without a title row. */
export const WithoutTitle: Story = {
  render: () => (
    <EmailShareRow
      items={[
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.isc2chapter-spain.com",
        },
      ]}
    />
  ),
};
