const searchFieldClass = ["w-full"] as const;

export type SearchFieldProps = {
  /** Id shared by the label and the input. Generated when omitted. */
  id?: string;
  /** Input name. Defaults to `q`. */
  name?: string;
  /** Accessible name. The caller supplies the language. */
  label: string;
  /** Accessible name for the search landmark. Omitted when absent. */
  regionLabel?: string;
  /** Submit button text. The caller supplies the language. */
  submitLabel: string;
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  /** Called with the current query when the form is submitted. */
  onSearch?: (query: string) => void;
  disabled?: boolean;
  className?: string;
};

/** Class string for the search form. */
export function searchFieldVariants({
  className,
}: Pick<SearchFieldProps, "className"> = {}): string {
  return [...searchFieldClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
