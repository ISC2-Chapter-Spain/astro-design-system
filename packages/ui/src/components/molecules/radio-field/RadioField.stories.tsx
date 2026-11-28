import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { RadioField, type RadioFieldProps } from "./RadioField";

/**
 * RadioField chooses one value under a group label.
 * The label, each choice, the hint, and the error come from the caller.
 */
const meta = {
  title: "molecules/RadioField",
  component: RadioField,
  tags: ["autodocs"],
} satisfies Meta<typeof RadioField>;

export default meta;

type Story = StoryObj<typeof meta>;

function ChoiceDemo(props: RadioFieldProps) {
  const [value, setValue] = useState(props.value ?? props.defaultValue ?? "");
  const chosen =
    props.options.find((option) => option.value === value)?.label ?? "";
  return (
    <div>
      <RadioField
        {...props}
        defaultValue={undefined}
        value={value}
        onValueChange={setValue}
      />
      <p className="mt-2 text-sm text-foreground">{chosen}</p>
    </div>
  );
}

/** Spanish format for a chapter meeting. */
export const Default: Story = {
  args: {
    id: "formato",
    name: "formato",
    label: "Formato",
    hint: "Elige cómo asistir.",
    defaultValue: "presencial",
    options: [
      { value: "presencial", label: "Presencial" },
      { value: "en-linea", label: "En línea" },
    ],
  },
  render: (args) => <ChoiceDemo {...args} />,
};

/** English format for the same meeting. */
export const English: Story = {
  args: {
    id: "format",
    name: "format",
    label: "Format",
    hint: "Choose how you will attend.",
    defaultValue: "in-person",
    options: [
      { value: "in-person", label: "In person" },
      { value: "online", label: "Online" },
    ],
  },
  render: (args) => <ChoiceDemo {...args} />,
};

/** Spanish format that failed validation. */
export const Invalid: Story = {
  args: {
    id: "formato-error",
    name: "formato",
    label: "Formato",
    error: "Elige un formato.",
    options: [
      { value: "presencial", label: "Presencial" },
      { value: "en-linea", label: "En línea" },
    ],
  },
  render: (args) => <ChoiceDemo {...args} />,
};

/** One choice that cannot be selected. */
export const Disabled: Story = {
  args: {
    id: "formato-disabled",
    label: "Formato",
    hint: "Elige cómo asistir.",
    defaultValue: "presencial",
    options: [
      { value: "presencial", label: "Presencial" },
      { value: "archivo", label: "Archivo", disabled: true },
    ],
  },
  render: (args) => <ChoiceDemo {...args} />,
};
