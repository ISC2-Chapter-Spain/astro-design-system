import type { FormEvent } from "react";
import { useId } from "react";
import { Button } from "../../atoms/button";
import { Input } from "../../atoms/input";
import { Label } from "../../atoms/label";
import { Stack } from "../../particles/stack";
import { VisuallyHidden } from "../../particles/visually-hidden";
import { type SearchFieldProps, searchFieldVariants } from "./types";

/**
 * Collects a chapter query and submits it.
 * The label, the placeholder, and the button text come from the caller.
 * The field does not call a backend.
 */
export function SearchField({
  id,
  name = "q",
  label,
  regionLabel,
  submitLabel,
  placeholder,
  defaultValue,
  value,
  onValueChange,
  onSearch,
  disabled = false,
  className,
}: SearchFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSearch?.(String(data.get(name) ?? ""));
  }

  return (
    <search
      aria-label={regionLabel}
      data-slot="search-field"
      className={searchFieldVariants({ className })}
    >
      <form onSubmit={handleSubmit}>
        <Stack gap={2}>
          <VisuallyHidden>
            <Label htmlFor={fieldId}>{label}</Label>
          </VisuallyHidden>
          <Stack direction="row" gap={2}>
            <Input
              id={fieldId}
              type="search"
              name={name}
              placeholder={placeholder}
              defaultValue={defaultValue}
              value={value}
              disabled={disabled}
              className="min-w-0 flex-1"
              onChange={(event) => {
                onValueChange?.(event.target.value);
              }}
            />
            <Button type="submit" disabled={disabled}>
              {submitLabel}
            </Button>
          </Stack>
        </Stack>
      </form>
    </search>
  );
}
