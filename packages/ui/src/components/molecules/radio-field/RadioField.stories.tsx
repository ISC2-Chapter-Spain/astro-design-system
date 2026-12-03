import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { RadioField, type RadioFieldProps } from "./RadioField";
import type { RadioFieldOption } from "./types";

const spanishFormats: readonly RadioFieldOption[] = [
  { value: "presencial", label: "Presencial" },
  { value: "en-linea", label: "En línea" },
];

const englishFormats: readonly RadioFieldOption[] = [
  { value: "in-person", label: "In person" },
  { value: "online", label: "Online" },
];

const disabledFormats: readonly RadioFieldOption[] = [
  { value: "presencial", label: "Presencial" },
  { value: "archivo", label: "Archivo", disabled: true },
];

const fixtureValues = ["presencial", "en-linea"] as const;

/** Playground knobs; options stay a fixed fixture. */
type RadioFieldPlaygroundArgs = {
  label: string;
  hint: string;
  error: string;
  defaultValue: (typeof fixtureValues)[number];
  disabled: boolean;
};

/**
 * RadioField chooses one value under a group label.
 * The label, each choice, the hint, and the error come from the caller.
 */
const meta = {
  title: "molecules/RadioField",
  component: RadioField,
  tags: ["autodocs"],
  args: {
    label: "Formato",
    hint: "Elige cómo asistir.",
    error: "",
    defaultValue: "presencial",
    disabled: false,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Accessible name for the group",
    },
    hint: {
      control: "text",
      description: "Extra guidance (empty hides the hint)",
    },
    error: {
      control: "text",
      description: "Validation message (empty hides the error)",
    },
    defaultValue: {
      control: "select",
      options: [...fixtureValues],
      description:
        "Initially selected fixture value (remounts when Controls change)",
    },
    disabled: {
      control: "boolean",
      description: "Disable the whole group",
    },
  },
  parameters: {
    controls: {
      include: ["label", "hint", "error", "defaultValue", "disabled"],
    },
  },
} satisfies Meta<RadioFieldPlaygroundArgs>;

export default meta;

type Story = StoryObj<RadioFieldPlaygroundArgs>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue changes so the select knob applies.
 */
export const Playground: Story = {
  render: ({ label, hint, error, defaultValue, disabled }) => (
    <RadioField
      key={defaultValue}
      name="formato"
      label={label}
      hint={hint || undefined}
      error={error || undefined}
      defaultValue={defaultValue}
      disabled={disabled}
      options={spanishFormats}
    />
  ),
};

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
  render: () => (
    <ChoiceDemo
      id="formato"
      name="formato"
      label="Formato"
      hint="Elige cómo asistir."
      defaultValue="presencial"
      options={spanishFormats}
    />
  ),
};

/** English format for the same meeting. */
export const English: Story = {
  render: () => (
    <ChoiceDemo
      id="format"
      name="format"
      label="Format"
      hint="Choose how you will attend."
      defaultValue="in-person"
      options={englishFormats}
    />
  ),
};

/** Spanish format that failed validation. */
export const Invalid: Story = {
  render: () => (
    <ChoiceDemo
      id="formato-error"
      name="formato"
      label="Formato"
      error="Elige un formato."
      options={spanishFormats}
    />
  ),
};

/** One choice that cannot be selected. */
export const Disabled: Story = {
  render: () => (
    <ChoiceDemo
      id="formato-disabled"
      label="Formato"
      hint="Elige cómo asistir."
      defaultValue="presencial"
      options={disabledFormats}
    />
  ),
};
