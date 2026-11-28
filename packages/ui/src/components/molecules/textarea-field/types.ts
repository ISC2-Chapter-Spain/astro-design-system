export type TextareaFieldProps = {
  /** Id shared by the label, the textarea, the hint, and the error. Generated when omitted. */
  id?: string;
  /** Textarea name. */
  name?: string;
  /** Accessible name. The caller supplies the language. */
  label: string;
  /** Extra guidance. The caller supplies the language. */
  hint?: string;
  /** Validation message. The caller supplies the language. */
  error?: string;
  placeholder?: string;
  /** Visible line count. The textarea keeps its minimum height when omitted. */
  rows?: number;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

const textareaFieldClass = ["w-full"] as const;

/** Class string for the labeled textarea. */
export function textareaFieldVariants({
  className,
}: Pick<TextareaFieldProps, "className"> = {}): string {
  return [...textareaFieldClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
