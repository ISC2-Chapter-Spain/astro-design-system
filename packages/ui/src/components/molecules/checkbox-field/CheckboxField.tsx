import { useId } from "react";
import { Checkbox } from "../../atoms/checkbox";
import { Label } from "../../atoms/label";
import { Stack } from "../../particles/stack";
import { type CheckboxFieldProps, checkboxFieldVariants } from "./types";

/**
 * Records one boolean choice under a label.
 * The label, the hint, and the error come from the caller.
 */
export function CheckboxField({
  id,
  name,
  label,
  hint,
  error,
  defaultChecked,
  checked,
  onCheckedChange,
  disabled = false,
  className,
}: CheckboxFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ");

  return (
    <Stack
      gap={2}
      data-slot="checkbox-field"
      className={checkboxFieldVariants({ className })}
    >
      <Stack direction="row" gap={2} className="items-center">
        <Checkbox
          id={fieldId}
          name={name}
          defaultChecked={defaultChecked}
          checked={checked}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          onCheckedChange={(next) => {
            if (typeof next === "boolean") {
              onCheckedChange?.(next);
            }
          }}
        />
        <Label htmlFor={fieldId}>{label}</Label>
      </Stack>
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
