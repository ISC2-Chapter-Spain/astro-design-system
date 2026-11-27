import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { InputField, type InputFieldProps } from "./InputField";

/**
 * InputField collects one form value under a label.
 * The label, the hint, and the error come from the caller.
 */
const meta = {
  title: "molecules/InputField",
  component: InputField,
  tags: ["autodocs"],
} satisfies Meta<typeof InputField>;

export default meta;

type Story = StoryObj<typeof meta>;

function ValueDemo(props: InputFieldProps) {
  const [value, setValue] = useState(props.value ?? "");
  return (
    <div>
      <InputField
        {...props}
        value={value}
        onValueChange={(next) => {
          setValue(next);
        }}
      />
      <p className="mt-2 text-sm text-foreground">{value}</p>
    </div>
  );
}

/** Spanish name field with a hint. */
export const Default: Story = {
  args: {
    id: "nombre",
    name: "nombre",
    label: "Nombre",
    hint: "Como aparece en el certificado.",
    placeholder: "Ana Pérez",
  },
  render: (args) => <ValueDemo {...args} />,
};

/** English name field with the same hint. */
export const English: Story = {
  args: {
    id: "name",
    name: "name",
    label: "Name",
    hint: "As it appears on the certificate.",
    placeholder: "Ana Perez",
  },
  render: (args) => <ValueDemo {...args} />,
};

/** Spanish name field that failed validation. */
export const Invalid: Story = {
  args: {
    id: "nombre-error",
    name: "nombre",
    label: "Nombre",
    error: "El nombre es obligatorio.",
    placeholder: "Ana Pérez",
  },
  render: (args) => <ValueDemo {...args} />,
};

/** A name field that cannot be edited. */
export const Disabled: Story = {
  args: {
    id: "nombre-disabled",
    label: "Nombre",
    hint: "Como aparece en el certificado.",
    defaultValue: "Ana Pérez",
    disabled: true,
  },
};
