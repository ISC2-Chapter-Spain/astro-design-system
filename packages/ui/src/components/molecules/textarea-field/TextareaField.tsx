import { useId } from "react";
import { Label } from "../../atoms/label";
import { Textarea } from "../../atoms/textarea";
import { Stack } from "../../particles/stack";
import { type TextareaFieldProps, textareaFieldVariants } from "./types";

/**
 * Collects a multiline value under a label.
 * The label, the hint, and the error come from the caller.
 */
export function TextareaField({
  id,
  name,
  label,
  hint,
  error,
  placeholder,
  rows,
  defaultValue,
  value,
  onValueChange,
  disabled = false,
  className,
}: TextareaFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ");

  return (
    <Stack
      gap={2}
      data-slot="textarea-field"
      className={textareaFieldVariants({ className })}
    >
      <Label htmlFor={fieldId}>{label}</Label>
      <Textarea
        id={fieldId}
        name={name}
        placeholder={placeholder}
        rows={rows}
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
