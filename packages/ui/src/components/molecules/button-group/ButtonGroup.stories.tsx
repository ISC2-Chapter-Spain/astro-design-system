import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  type ButtonVariant,
  buttonVariantNames,
} from "../../atoms/button/types";
import { ButtonGroup, type ButtonGroupProps } from "./ButtonGroup";

/** Playground knobs around a two-action fixture; onClick stays out of Controls. */
type ButtonGroupPlaygroundArgs = {
  label: string;
  firstActionLabel: string;
  secondActionLabel: string;
  secondActionVariant: ButtonVariant;
  firstActionDisabled: boolean;
};

/**
 * ButtonGroup lines up related chapter actions.
 * Each label comes from the caller.
 */
const meta = {
  title: "molecules/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  args: {
    label: "Acciones del evento",
    firstActionLabel: "Inscribirme",
    secondActionLabel: "Detalles",
    secondActionVariant: "outline",
    firstActionDisabled: false,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Accessible name for the group",
    },
    firstActionLabel: {
      control: "text",
      description: "First action label",
    },
    secondActionLabel: {
      control: "text",
      description: "Second action label",
    },
    secondActionVariant: {
      control: "select",
      options: [...buttonVariantNames],
      description: "Second action button variant",
    },
    firstActionDisabled: {
      control: "boolean",
      description: "Disable the first action",
    },
  },
  parameters: {
    controls: {
      include: [
        "label",
        "firstActionLabel",
        "secondActionLabel",
        "secondActionVariant",
        "firstActionDisabled",
      ],
    },
  },
} satisfies Meta<ButtonGroupPlaygroundArgs>;

export default meta;

type Story = StoryObj<ButtonGroupPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({
    label,
    firstActionLabel,
    secondActionLabel,
    secondActionVariant,
    firstActionDisabled,
  }) => (
    <ButtonGroup
      label={label}
      actions={[
        { label: firstActionLabel, disabled: firstActionDisabled },
        { label: secondActionLabel, variant: secondActionVariant },
      ]}
    />
  ),
};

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
    firstActionLabel: "Inscribirme",
    secondActionLabel: "Detalles",
    secondActionVariant: "outline",
    firstActionDisabled: false,
  },
  render: ({
    label,
    firstActionLabel,
    secondActionLabel,
    secondActionVariant,
    firstActionDisabled,
  }) => (
    <ActionDemo
      label={label}
      actions={[
        { label: firstActionLabel, disabled: firstActionDisabled },
        { label: secondActionLabel, variant: secondActionVariant },
      ]}
    />
  ),
};

/** English actions for the same event. */
export const English: Story = {
  render: () => (
    <ActionDemo
      label="Event actions"
      actions={[
        { label: "Register" },
        { label: "Details", variant: "outline" },
      ]}
    />
  ),
};

/** One action that cannot be used. */
export const Disabled: Story = {
  render: () => (
    <ButtonGroup
      label="Acciones del evento"
      actions={[
        { label: "Inscribirme", disabled: true },
        { label: "Detalles", variant: "outline" },
      ]}
    />
  ),
};
