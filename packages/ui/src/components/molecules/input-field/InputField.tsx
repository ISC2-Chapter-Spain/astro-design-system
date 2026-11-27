import { useId } from "react";
import { Input } from "../../atoms/input";
import { Label } from "../../atoms/label";
import { Stack } from "../../particles/stack";
import { type InputFieldProps, inputFieldVariants } from "./types";

/**
 * Collects one form value under a label.
 * The label, the hint, and the error come from the caller.
 */
export function InputField({
  id,
  name,
  label,
  hint,
  error,
  placeholder,
  type = "text",
  defaultValue,
  value,
  onValueChange,
  disabled = false,
  className,
}: InputFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ");

  return (
    <Stack
      gap={2}
      data-slot="input-field"
      className={inputFieldVariants({ className })}
    >
      <Label htmlFor={fieldId}>{label}</Label>
      <Input
        id={fieldId}
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        value={value}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        onChange={(event) => {
          onValueChange?.(event.target.value);
        }}
      />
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
