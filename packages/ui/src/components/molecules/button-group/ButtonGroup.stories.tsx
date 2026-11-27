import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ButtonGroup, type ButtonGroupProps } from "./ButtonGroup";

/**
 * ButtonGroup lines up related chapter actions.
 * Each label comes from the caller.
 */
const meta = {
  title: "molecules/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof ButtonGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

function ActionDemo(props: ButtonGroupProps) {
  const [chosen, setChosen] = useState("");
  return (
    <div>
      <ButtonGroup
        {...props}
        actions={props.actions.map((action) => ({
          ...action,
          onClick: () => {
            setChosen(action.label);
          },
        }))}
      />
      <p className="mt-2 text-sm text-foreground">{chosen}</p>
    </div>
  );
}

/** Spanish actions for an event. */
export const Default: Story = {
  args: {
    label: "Acciones del evento",
    actions: [
      { label: "Inscribirme" },
      { label: "Detalles", variant: "outline" },
    ],
  },
  render: (args) => <ActionDemo {...args} />,
};

/** English actions for the same event. */
export const English: Story = {
  args: {
    label: "Event actions",
    actions: [{ label: "Register" }, { label: "Details", variant: "outline" }],
  },
  render: (args) => <ActionDemo {...args} />,
};

/** One action that cannot be used. */
export const Disabled: Story = {
  args: {
    label: "Acciones del evento",
    actions: [
      { label: "Inscribirme", disabled: true },
      { label: "Detalles", variant: "outline" },
    ],
  },
};
