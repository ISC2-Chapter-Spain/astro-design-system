import { useId } from "react";
import { Label } from "../../atoms/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../atoms/select";
import { Stack } from "../../particles/stack";
import { type SelectFieldProps, selectFieldVariants } from "./types";

/**
 * Chooses one value under a label.
 * The label, each choice, the hint, and the error come from the caller.
 */
export function SelectField({
  id,
  name,
  label,
  options,
  hint,
  error,
  placeholder,
  defaultValue,
  value,
  onValueChange,
  disabled = false,
  className,
}: SelectFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ");

  return (
    <Stack
      gap={2}
      data-slot="select-field"
      className={selectFieldVariants({ className })}
    >
      <Label htmlFor={fieldId}>{label}</Label>
      <Select
        name={name}
        defaultValue={defaultValue}
        value={value}
        disabled={disabled}
        onValueChange={onValueChange}
      >
        <SelectTrigger
          id={fieldId}
          disabled={disabled}
          className="min-w-full"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option, index) => (
            <SelectItem
              key={`${option.value}-${index}`}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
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
