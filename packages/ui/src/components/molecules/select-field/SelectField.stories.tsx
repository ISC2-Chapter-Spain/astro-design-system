import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SelectField, type SelectFieldProps } from "./SelectField";

/**
 * SelectField chooses one value under a label.
 * The label, each choice, the hint, and the error come from the caller.
 */
const meta = {
  title: "molecules/SelectField",
  component: SelectField,
  tags: ["autodocs"],
} satisfies Meta<typeof SelectField>;

export default meta;

type Story = StoryObj<typeof meta>;

const spanishFormats = [
  { value: "presencial", label: "Presencial" },
  { value: "online", label: "En línea" },
  { value: "hibrido", label: "Híbrido" },
];

const englishFormats = [
  { value: "in-person", label: "In person" },
  { value: "online", label: "Online" },
  { value: "hybrid", label: "Hybrid" },
];

function ValueDemo(props: SelectFieldProps) {
  const [value, setValue] = useState(props.value ?? "");
  const selected =
    props.options.find((option) => option.value === value)?.label ?? value;
  return (
    <div>
      <SelectField
        {...props}
        value={value}
        onValueChange={(next) => {
          setValue(next);
        }}
      />
      <p className="mt-2 text-sm text-foreground">{selected}</p>
    </div>
  );
}

/** Spanish format field with a hint. */
export const Default: Story = {
  args: {
    id: "formato",
    name: "formato",
    label: "Formato",
    hint: "Elige cómo quieres asistir.",
    placeholder: "Elige un formato",
    options: spanishFormats,
  },
  render: (args) => <ValueDemo {...args} />,
};

/** English format field with the same hint. */
export const English: Story = {
  args: {
    id: "format",
    name: "format",
    label: "Format",
    hint: "Choose how you want to attend.",
    placeholder: "Choose a format",
    options: englishFormats,
  },
  render: (args) => <ValueDemo {...args} />,
};

/** Spanish format field that failed validation. */
export const Invalid: Story = {
  args: {
    id: "formato-error",
    name: "formato",
    label: "Formato",
    error: "El formato es obligatorio.",
    placeholder: "Elige un formato",
    options: spanishFormats,
  },
  render: (args) => <ValueDemo {...args} />,
};

/** A format field that cannot be changed. */
export const Disabled: Story = {
  args: {
    id: "formato-disabled",
    label: "Formato",
    hint: "Elige cómo quieres asistir.",
    defaultValue: "presencial",
    options: spanishFormats,
    disabled: true,
  },
};
