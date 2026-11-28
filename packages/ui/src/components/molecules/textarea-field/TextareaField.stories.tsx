import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { TextareaField, type TextareaFieldProps } from "./TextareaField";

/**
 * TextareaField collects a multiline value under a label.
 * The label, the hint, and the error come from the caller.
 */
const meta = {
  title: "molecules/TextareaField",
  component: TextareaField,
  tags: ["autodocs"],
} satisfies Meta<typeof TextareaField>;

export default meta;

type Story = StoryObj<typeof meta>;

function ValueDemo(props: TextareaFieldProps) {
  const [value, setValue] = useState(props.value ?? "");
  return (
    <div>
      <TextareaField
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

/** Spanish message field with a hint. */
export const Default: Story = {
  args: {
    id: "mensaje",
    name: "mensaje",
    label: "Mensaje",
    hint: "Cuéntanos en qué podemos ayudarte.",
    placeholder: "Hola, capítulo",
    rows: 4,
  },
  render: (args) => <ValueDemo {...args} />,
};

/** English message field with the same hint. */
export const English: Story = {
  args: {
    id: "message",
    name: "message",
    label: "Message",
    hint: "Tell us how we can help.",
    placeholder: "Hello, chapter",
    rows: 4,
  },
  render: (args) => <ValueDemo {...args} />,
};

/** Spanish message field that failed validation. */
export const Invalid: Story = {
  args: {
    id: "mensaje-error",
    name: "mensaje",
    label: "Mensaje",
    error: "El mensaje es obligatorio.",
    placeholder: "Hola, capítulo",
    rows: 4,
  },
  render: (args) => <ValueDemo {...args} />,
};

/** A message field that cannot be edited. */
export const Disabled: Story = {
  args: {
    id: "mensaje-disabled",
    label: "Mensaje",
    hint: "Cuéntanos en qué podemos ayudarte.",
    defaultValue: "Hola, capítulo",
    rows: 4,
    disabled: true,
  },
};
