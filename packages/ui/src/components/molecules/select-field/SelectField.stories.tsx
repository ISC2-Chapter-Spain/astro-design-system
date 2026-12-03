import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SelectField, type SelectFieldProps } from "./SelectField";
import type { SelectFieldOption } from "./types";

const spanishFormats: readonly SelectFieldOption[] = [
  { value: "presencial", label: "Presencial" },
  { value: "online", label: "En línea" },
  { value: "hibrido", label: "Híbrido" },
];

const englishFormats: readonly SelectFieldOption[] = [
  { value: "in-person", label: "In person" },
  { value: "online", label: "Online" },
  { value: "hybrid", label: "Hybrid" },
];

const fixtureValues = ["presencial", "online", "hibrido"] as const;

/** Playground knobs; options stay a fixed fixture. */
type SelectFieldPlaygroundArgs = {
  label: string;
  hint: string;
  error: string;
  placeholder: string;
  defaultValue: (typeof fixtureValues)[number];
  disabled: boolean;
};

/**
 * SelectField chooses one value under a label.
 * The label, each choice, the hint, and the error come from the caller.
 */
const meta = {
  title: "molecules/SelectField",
  component: SelectField,
  tags: ["autodocs"],
  args: {
    label: "Formato",
    hint: "Elige cómo quieres asistir.",
    error: "",
    placeholder: "Elige un formato",
    defaultValue: "presencial",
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
      description: "Text shown before a choice is selected",
    },
    defaultValue: {
      control: "select",
      options: [...fixtureValues],
      description:
        "Initially selected fixture value (remounts when Controls change)",
    },
    disabled: {
      control: "boolean",
      description: "Disable the field",
    },
  },
  parameters: {
    controls: {
      include: [
        "label",
        "hint",
        "error",
        "placeholder",
        "defaultValue",
        "disabled",
      ],
    },
  },
} satisfies Meta<SelectFieldPlaygroundArgs>;

export default meta;

type Story = StoryObj<SelectFieldPlaygroundArgs>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue changes so the select knob applies.
 */
export const Playground: Story = {
  render: ({ label, hint, error, placeholder, defaultValue, disabled }) => (
    <SelectField
      key={defaultValue}
      name="formato"
      label={label}
      hint={hint || undefined}
      error={error || undefined}
      placeholder={placeholder}
      defaultValue={defaultValue}
      disabled={disabled}
      options={spanishFormats}
    />
  ),
};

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
  render: () => (
    <ValueDemo
      id="formato"
      name="formato"
      label="Formato"
      hint="Elige cómo quieres asistir."
      placeholder="Elige un formato"
      options={spanishFormats}
    />
  ),
};

/** English format field with the same hint. */
export const English: Story = {
  render: () => (
    <ValueDemo
      id="format"
      name="format"
      label="Format"
      hint="Choose how you want to attend."
      placeholder="Choose a format"
      options={englishFormats}
    />
  ),
};

/** Spanish format field that failed validation. */
export const Invalid: Story = {
  render: () => (
    <ValueDemo
      id="formato-error"
      name="formato"
      label="Formato"
      error="El formato es obligatorio."
      placeholder="Elige un formato"
      options={spanishFormats}
    />
  ),
};

/** A format field that cannot be changed. */
export const Disabled: Story = {
  render: () => (
    <SelectField
      id="formato-disabled"
      label="Formato"
      hint="Elige cómo quieres asistir."
      defaultValue="presencial"
      options={spanishFormats}
      disabled
    />
  ),
};
