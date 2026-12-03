import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { PromoBar, type PromoBarProps } from "./PromoBar";

/**
 * PromoBar shows one registration notice.
 * The message, the detail link, and the register action come from the caller.
 */
const meta = {
  title: "molecules/PromoBar",
  component: PromoBar,
  tags: ["autodocs"],
  args: {
    label: "Registro",
    message: "La inscripción al encuentro de Madrid está abierta.",
    linkLabel: "Detalles",
    href: "#detalles",
    actionLabel: "Regístrate",
  },
  argTypes: {
    label: {
      control: "text",
      description: "Accessible name for the strip",
    },
    message: {
      control: "text",
      description: "Promotional sentence",
    },
    linkLabel: {
      control: "text",
      description: "Text of the detail link",
    },
    href: {
      control: "text",
      description: "Destination of the detail link",
    },
    actionLabel: {
      control: "text",
      description: "Text of the register action",
    },
    onAction: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: ["label", "message", "linkLabel", "href", "actionLabel"],
    },
  },
} satisfies Meta<typeof PromoBar>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {};

function ActionDemo(props: PromoBarProps) {
  const [registered, setRegistered] = useState("");
  return (
    <div>
      <PromoBar
        {...props}
        onAction={() => {
          setRegistered(props.actionLabel);
        }}
      />
      <p className="mt-2 text-sm text-foreground">{registered}</p>
    </div>
  );
}

/** Spanish registration notice for a chapter meeting. */
export const Default: Story = {
  args: {
    label: "Registro",
    message: "La inscripción al encuentro de Madrid está abierta.",
    linkLabel: "Detalles",
    href: "#detalles",
    actionLabel: "Regístrate",
  },
  render: (args) => <ActionDemo {...args} />,
};

/** English registration notice for the same meeting. */
export const English: Story = {
  args: {
    label: "Registration",
    message: "Registration for the Madrid meeting is open.",
    linkLabel: "Details",
    href: "#details",
    actionLabel: "Register",
  },
  render: (args) => <ActionDemo {...args} />,
};
