import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CheckboxField, type CheckboxFieldProps } from "./CheckboxField";

/**
 * CheckboxField records one boolean choice under a label.
 * The label, the hint, and the error come from the caller.
 */
const meta = {
  title: "molecules/CheckboxField",
  component: CheckboxField,
  tags: ["autodocs"],
  args: {
    name: "consentimiento",
    label: "Acepto el código de conducta.",
    hint: "Puedes retirarlo cuando quieras.",
    error: "",
    defaultChecked: false,
    disabled: false,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Accessible name for the choice",
    },
    hint: {
      control: "text",
      description: "Extra guidance (empty hides the hint)",
    },
    error: {
      control: "text",
      description: "Validation message (empty hides the error)",
    },
    name: {
      control: "text",
      description: "Native checkbox name",
    },
    defaultChecked: {
      control: "boolean",
      description: "Initial checked state (remounts when Controls change)",
    },
    disabled: {
      control: "boolean",
      description: "Disable the control",
    },
    checked: { table: { disable: true } },
    onCheckedChange: { table: { disable: true } },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: ["label", "hint", "error", "name", "defaultChecked", "disabled"],
    },
  },
} satisfies Meta<typeof CheckboxField>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultChecked changes so the knob applies; click still toggles locally.
 */
export const Playground: Story = {
  render: ({ hint, error, defaultChecked, ...args }) => (
    <CheckboxField
      key={String(defaultChecked)}
      {...args}
      defaultChecked={defaultChecked}
      hint={hint || undefined}
      error={error || undefined}
    />
  ),
};

/**
 * Controlled checked fixture; the checkbox and its label show the state and the
 * story renders nothing else under the field.
 */
function ValueDemo(props: CheckboxFieldProps) {
  const [checked, setChecked] = useState(props.checked ?? false);
  return (
    <CheckboxField
      {...props}
      checked={checked}
      onCheckedChange={(next) => {
        setChecked(next);
      }}
    />
  );
}

/** Spanish consent field with a hint. */
export const Default: Story = {
  args: {
    id: "consentimiento",
    name: "consentimiento",
    label: "Acepto el código de conducta.",
    hint: "Puedes retirarlo cuando quieras.",
  },
  render: (args) => <ValueDemo {...args} />,
};

/** English consent field with the same hint. */
export const English: Story = {
  args: {
    id: "consent",
    name: "consent",
    label: "I accept the code of conduct.",
    hint: "You can withdraw it at any time.",
  },
  render: (args) => <ValueDemo {...args} />,
};

/** Spanish consent field that failed validation. */
export const Invalid: Story = {
  args: {
    id: "consentimiento-error",
    name: "consentimiento",
    label: "Acepto el código de conducta.",
    error: "El consentimiento es obligatorio.",
  },
  render: (args) => <ValueDemo {...args} />,
};

/** A consent field that cannot be changed. */
export const Disabled: Story = {
  args: {
    id: "consentimiento-disabled",
    label: "Acepto el código de conducta.",
    hint: "Puedes retirarlo cuando quieras.",
    defaultChecked: true,
    disabled: true,
  },
};
