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
  args: {
    name: "mensaje",
    label: "Mensaje",
    hint: "Cuéntanos en qué podemos ayudarte.",
    error: "",
    placeholder: "Hola, capítulo",
    rows: 4,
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
    rows: {
      control: { type: "number", min: 1, max: 20, step: 1 },
      description: "Visible line count",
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
    name: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "label",
        "hint",
        "error",
        "placeholder",
        "rows",
        "defaultValue",
        "disabled",
      ],
    },
  },
} satisfies Meta<typeof TextareaField>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue or rows change so those knobs apply.
 */
export const Playground: Story = {
  render: ({ hint, error, defaultValue, rows, ...args }) => (
    <TextareaField
      key={`${String(defaultValue)}-${String(rows)}`}
      {...args}
      rows={rows}
      defaultValue={defaultValue}
      hint={hint || undefined}
      error={error || undefined}
    />
  ),
};

/**
 * Controlled value fixture; the textarea shows what was typed and the story
 * renders nothing else under the field.
 */
function ValueDemo(props: TextareaFieldProps) {
  const [value, setValue] = useState(props.value ?? "");
  return (
    <TextareaField
      {...props}
      value={value}
      onValueChange={(next) => {
        setValue(next);
      }}
    />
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
