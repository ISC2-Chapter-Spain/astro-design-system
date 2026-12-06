import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { InputField, type InputFieldProps } from "./InputField";

const inputTypeOptions = [
  "text",
  "email",
  "password",
  "search",
  "tel",
  "url",
  "number",
] as const;

/**
 * InputField collects one form value under a label.
 * The label, the hint, and the error come from the caller.
 */
const meta = {
  title: "molecules/InputField",
  component: InputField,
  tags: ["autodocs"],
  args: {
    name: "nombre",
    label: "Nombre",
    hint: "Como aparece en el certificado.",
    error: "",
    placeholder: "Ana Pérez",
    type: "text",
    defaultValue: "",
    disabled: false,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Accessible name for the field",
    },
    hint: {
      control: "text",
      description: "Extra guidance (empty hides the hint)",
    },
    error: {
      control: "text",
      description: "Validation message (empty hides the error)",
    },
    placeholder: {
      control: "text",
      description: "Placeholder text",
    },
    type: {
      control: "select",
      options: [...inputTypeOptions],
      description: "Native input type",
    },
    name: {
      control: "text",
      description: "Input name",
    },
    defaultValue: {
      control: "text",
      description: "Initial value (remounts when Controls change)",
    },
    disabled: {
      control: "boolean",
      description: "Disable the field",
    },
    value: { table: { disable: true } },
    onValueChange: { table: { disable: true } },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "label",
        "hint",
        "error",
        "placeholder",
        "type",
        "name",
        "defaultValue",
        "disabled",
      ],
    },
  },
} satisfies Meta<typeof InputField>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue or type changes so the knobs apply.
 */
export const Playground: Story = {
  render: ({ hint, error, defaultValue, type, ...args }) => (
    <InputField
      key={`${String(defaultValue)}-${String(type)}`}
      {...args}
      type={type}
      defaultValue={defaultValue}
      hint={hint || undefined}
      error={error || undefined}
    />
  ),
};

/**
 * Controlled value fixture; the input shows what was typed and the story
 * renders nothing else under the field.
 */
function ValueDemo(props: InputFieldProps) {
  const [value, setValue] = useState(props.value ?? "");
  return (
    <InputField
      {...props}
      value={value}
      onValueChange={(next) => {
        setValue(next);
      }}
    />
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
