import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { QuizStep, type QuizStepProps } from "./QuizStep";

/**
 * QuizStep shows one quiz question and a continue button.
 * The question, each choice, the hint, the error, and the button text come from the caller.
 */
const meta = {
  title: "molecules/QuizStep",
  component: QuizStep,
  tags: ["autodocs"],
} satisfies Meta<typeof QuizStep>;

export default meta;

type Story = StoryObj<typeof meta>;

const spanishFormats = [
  { value: "presencial", label: "Presencial" },
  { value: "online", label: "En línea" },
];

const englishFormats = [
  { value: "in-person", label: "In person" },
  { value: "online", label: "Online" },
];

function ValueDemo(props: QuizStepProps) {
  const [value, setValue] = useState(props.value ?? "");
  const [continued, setContinued] = useState("");
  const selected =
    props.options.find((option) => option.value === value)?.label ?? "";
  const continuedLabel =
    props.options.find((option) => option.value === continued)?.label ?? "";
  return (
    <div>
      <QuizStep
        {...props}
        value={value}
        onValueChange={(next) => {
          setValue(next);
        }}
        onContinue={(next) => {
          setContinued(next);
        }}
      />
      <p className="mt-2 text-sm text-foreground">{selected}</p>
      <p className="mt-2 text-sm text-foreground">{continuedLabel}</p>
    </div>
  );
}

/** Spanish attendance question. Continue stays off until a choice exists. */
export const Default: Story = {
  args: {
    id: "formato",
    name: "formato",
    question: "¿Cómo prefieres asistir?",
    hint: "Elige una opción.",
    actionLabel: "Siguiente",
    options: spanishFormats,
  },
  render: (args) => <ValueDemo {...args} />,
};

/** English attendance question with the same choices. */
export const English: Story = {
  args: {
    id: "format",
    name: "format",
    question: "How do you want to attend?",
    hint: "Choose one option.",
    actionLabel: "Next",
    options: englishFormats,
  },
  render: (args) => <ValueDemo {...args} />,
};

/** Spanish question that failed validation. Continue stays off. */
export const Invalid: Story = {
  args: {
    id: "formato-error",
    name: "formato",
    question: "¿Cómo prefieres asistir?",
    error: "Elige un formato.",
    actionLabel: "Siguiente",
    options: spanishFormats,
  },
  render: (args) => <ValueDemo {...args} />,
};

/** A question that cannot be changed. */
export const Disabled: Story = {
  args: {
    id: "formato-disabled",
    question: "¿Cómo prefieres asistir?",
    hint: "Elige una opción.",
    actionLabel: "Siguiente",
    options: spanishFormats,
    defaultValue: "presencial",
    disabled: true,
  },
};
