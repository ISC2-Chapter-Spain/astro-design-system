export type RadioFieldOption = {
  /** Value submitted with the group. */
  value: string;
  /** Choice text. The caller supplies the language. */
  label: string;
  disabled?: boolean;
};

export type RadioFieldProps = {
  /** Id shared by the group label, the choices, the hint, and the error. Generated when omitted. */
  id?: string;
  /** Radio group name. */
  name?: string;
  /** Accessible name for the group. The caller supplies the language. */
  label: string;
  options: readonly RadioFieldOption[];
  /** Extra guidance. The caller supplies the language. */
  hint?: string;
  /** Validation message. The caller supplies the language. */
  error?: string;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

const radioFieldClass = ["w-full"] as const;

/** Class string for the labeled radio group. */
export function radioFieldVariants({
  className,
}: Pick<RadioFieldProps, "className"> = {}): string {
  return [...radioFieldClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
