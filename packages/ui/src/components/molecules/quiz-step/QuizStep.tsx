import { useState } from "react";
import { Button } from "../../atoms/button";
import { Stack } from "../../particles/stack";
import { RadioField } from "../radio-field";
import { type QuizStepProps, quizStepVariants } from "./types";

/**
 * Shows one quiz question and a continue button.
 * The question, each choice, the hint, the error, and the button text come from the caller.
 */
export function QuizStep({
  id,
  name,
  question,
  options,
  hint,
  error,
  actionLabel,
  defaultValue,
  value,
  onValueChange,
  onContinue,
  disabled = false,
  className,
}: QuizStepProps) {
  const [picked, setPicked] = useState(defaultValue ?? "");
  const selected = value ?? picked;

  return (
    <Stack
      gap={4}
      data-slot="quiz-step"
      className={quizStepVariants({ className })}
    >
      <RadioField
        id={id}
        name={name}
        label={question}
        options={options}
        hint={hint}
        error={error}
        value={selected}
        disabled={disabled}
        onValueChange={(next) => {
          setPicked(next);
          onValueChange?.(next);
        }}
      />
      <Button
        type="button"
        disabled={disabled || selected.length === 0}
        onClick={() => {
          if (selected.length > 0) {
            onContinue?.(selected);
          }
        }}
      >
        {actionLabel}
      </Button>
    </Stack>
  );
}
