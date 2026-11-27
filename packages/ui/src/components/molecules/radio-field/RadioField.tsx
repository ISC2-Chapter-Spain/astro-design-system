import { useId } from "react";
import { Label } from "../../atoms/label";
import { RadioGroup, RadioGroupItem } from "../../atoms/radio-group";
import { Stack } from "../../particles/stack";
import { type RadioFieldProps, radioFieldVariants } from "./types";

/**
 * Chooses one value under a group label.
 * The label, each choice, the hint, and the error come from the caller.
 */
export function RadioField({
  id,
  name,
  label,
  options,
  hint,
  error,
  defaultValue,
  value,
  onValueChange,
  disabled = false,
  className,
}: RadioFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const labelId = `${fieldId}-label`;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ");

  return (
    <Stack
      gap={2}
      data-slot="radio-field"
      className={radioFieldVariants({ className })}
    >
      <Label id={labelId}>{label}</Label>
      <RadioGroup
        name={name}
        defaultValue={defaultValue}
        value={value}
        disabled={disabled}
        aria-labelledby={labelId}
        aria-describedby={describedBy || undefined}
        aria-invalid={error ? true : undefined}
        onValueChange={onValueChange}
      >
        {options.map((option, index) => {
          const itemId = `${fieldId}-${index}`;
          return (
            <Stack
              key={`${option.value}-${index}`}
              direction="row"
              gap={2}
              className="items-center"
            >
              <RadioGroupItem
                id={itemId}
                value={option.value}
                disabled={option.disabled}
              />
              <Label htmlFor={itemId}>{option.label}</Label>
            </Stack>
          );
        })}
      </RadioGroup>
      {hint ? (
        <p id={hintId} className="text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </Stack>
  );
}
