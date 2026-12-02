import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmailButton } from "./EmailButton";

const emailButtonTargetOptions = ["_self", "_blank"] as const;

/**
 * EmailButton is a table-safe newsletter call to action.
 * The fill and text come from the email token subset. The control does not send mail.
 */
const meta = {
  title: "atoms/EmailButton",
  component: EmailButton,
  tags: ["autodocs"],
  args: {
    href: "https://www.isc2chapter-spain.com/ds",
    children: "Ver el evento",
    target: "_self",
  },
  argTypes: {
    href: {
      control: "text",
      description: "Destination URL",
    },
    children: {
      control: "text",
      description: "Visible CTA label",
    },
    target: {
      control: "select",
      options: [...emailButtonTargetOptions],
      description: "Link target",
    },
    className: { table: { disable: true } },
    rel: { table: { disable: true } },
  },
  // Re-enable a simple string `children` knob; keep other global hides.
  parameters: {
    controls: {
      exclude:
        /^(className|asChild|ref|dangerouslySetInnerHTML|on[A-Z].*|rel)$/,
    },
  },
} satisfies Meta<typeof EmailButton>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Gallery stories below stay args- or render-based. */
export const Playground: Story = {};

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
