export type CheckboxFieldProps = {
  /** Id shared by the label, the checkbox, the hint, and the error. Generated when omitted. */
  id?: string;
  /** Native checkbox name. */
  name?: string;
  /** Accessible name. The caller supplies the language. */
  label: string;
  /** Extra guidance. The caller supplies the language. */
  hint?: string;
  /** Validation message. The caller supplies the language. */
  error?: string;
  defaultChecked?: boolean;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
};

const checkboxFieldClass = ["w-full"] as const;

/** Class string for the labeled checkbox. */
export function checkboxFieldVariants({
  className,
}: Pick<CheckboxFieldProps, "className"> = {}): string {
  return [...checkboxFieldClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
