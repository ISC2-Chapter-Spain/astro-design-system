export type InputFieldProps = {
  /** Id shared by the label, the input, the hint, and the error. Generated when omitted. */
  id?: string;
  /** Input name. */
  name?: string;
  /** Accessible name. The caller supplies the language. */
  label: string;
  /** Extra guidance. The caller supplies the language. */
  hint?: string;
  /** Validation message. The caller supplies the language. */
  error?: string;
  placeholder?: string;
  /** Native input type. Defaults to `text`. */
  type?: string;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

const inputFieldClass = ["w-full"] as const;

/** Class string for the labeled field. */
export function inputFieldVariants({
  className,
}: Pick<InputFieldProps, "className"> = {}): string {
  return [...inputFieldClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
