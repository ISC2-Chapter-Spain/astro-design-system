import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { QuizStep, type QuizStepProps } from "./QuizStep";
import type { QuizStepOption } from "./types";

const spanishFormats: readonly QuizStepOption[] = [
  { value: "presencial", label: "Presencial" },
  { value: "online", label: "En línea" },
];

const englishFormats: readonly QuizStepOption[] = [
  { value: "in-person", label: "In person" },
  { value: "online", label: "Online" },
];

const fixtureValues = ["presencial", "online"] as const;

/** Playground knobs; options stay a fixed fixture. */
type QuizStepPlaygroundArgs = {
  question: string;
  hint: string;
  error: string;
  actionLabel: string;
  defaultValue: (typeof fixtureValues)[number];
  disabled: boolean;
};

/**
 * QuizStep shows one quiz question and a continue button.
 * The question, each choice, the hint, the error, and the button text come from the caller.
 */
const meta = {
  title: "molecules/QuizStep",
  component: QuizStep,
  tags: ["autodocs"],
  args: {
    question: "¿Cómo prefieres asistir?",
    hint: "Elige una opción.",
    error: "",
    actionLabel: "Siguiente",
    defaultValue: "presencial",
    disabled: false,
  },
  argTypes: {
    question: {
      control: "text",
      description: "Question text",
    },
    hint: {
      control: "text",
      description: "Extra guidance (empty hides the hint)",
    },
    error: {
      control: "text",
      description: "Validation message (empty hides the error)",
    },
    actionLabel: {
      control: "text",
      description: "Continue button text",
    },
    defaultValue: {
      control: "select",
      options: [...fixtureValues],
      description:
        "Initially selected fixture value (remounts when Controls change)",
    },
    disabled: {
      control: "boolean",
      description: "Disable the question",
    },
  },
  parameters: {
    controls: {
      include: [
        "question",
        "hint",
        "error",
        "actionLabel",
        "defaultValue",
        "disabled",
      ],
    },
  },
} satisfies Meta<QuizStepPlaygroundArgs>;

export default meta;

type Story = StoryObj<QuizStepPlaygroundArgs>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue changes so the select knob applies.
 */
export const Playground: Story = {
  render: ({ question, hint, error, actionLabel, defaultValue, disabled }) => (
    <QuizStep
      key={defaultValue}
      name="formato"
      question={question}
      hint={hint || undefined}
      error={error || undefined}
      actionLabel={actionLabel}
      defaultValue={defaultValue}
      disabled={disabled}
      options={spanishFormats}
    />
  ),
};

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
  render: () => (
    <ValueDemo
      id="formato"
      name="formato"
      question="¿Cómo prefieres asistir?"
      hint="Elige una opción."
      actionLabel="Siguiente"
      options={spanishFormats}
    />
  ),
};

/** English attendance question with the same choices. */
export const English: Story = {
  render: () => (
    <ValueDemo
      id="format"
      name="format"
      question="How do you want to attend?"
      hint="Choose one option."
      actionLabel="Next"
      options={englishFormats}
    />
  ),
};

/** Spanish question that failed validation. Continue stays off. */
export const Invalid: Story = {
  render: () => (
    <ValueDemo
      id="formato-error"
      name="formato"
      question="¿Cómo prefieres asistir?"
      error="Elige un formato."
      actionLabel="Siguiente"
      options={spanishFormats}
    />
  ),
};

/** A question that cannot be changed. */
export const Disabled: Story = {
  render: () => (
    <QuizStep
      id="formato-disabled"
      question="¿Cómo prefieres asistir?"
      hint="Elige una opción."
      actionLabel="Siguiente"
      options={spanishFormats}
      defaultValue="presencial"
      disabled
    />
  ),
};
