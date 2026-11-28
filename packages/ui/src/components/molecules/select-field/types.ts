export type SelectFieldOption = {
  /** Value submitted with the field. */
  value: string;
  /** Choice text. The caller supplies the language. */
  label: string;
  disabled?: boolean;
};

export type SelectFieldProps = {
  /** Id shared by the label, the trigger, the hint, and the error. Generated when omitted. */
  id?: string;
  /** Native select name. */
  name?: string;
  /** Accessible name. The caller supplies the language. */
  label: string;
  options: readonly SelectFieldOption[];
  /** Extra guidance. The caller supplies the language. */
  hint?: string;
  /** Validation message. The caller supplies the language. */
  error?: string;
  /** Text shown before a choice is selected. The caller supplies the language. */
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

const selectFieldClass = ["w-full"] as const;

/** Class string for the labeled select. */
export function selectFieldVariants({
  className,
}: Pick<SelectFieldProps, "className"> = {}): string {
  return [...selectFieldClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
