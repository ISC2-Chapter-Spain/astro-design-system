import type { ComponentProps } from "react";

export type SiteSearchFormAutocomplete = NonNullable<
  ComponentProps<"input">["aria-autocomplete"]
>;

export type SiteSearchFormProps = {
  /** Controlled query. When set, the input reflects this value. */
  value?: string;
  /** Initial query for the uncontrolled form. */
  defaultValue?: string;
  /** Called with the next query when the input or the clear button changes it. */
  onChange?: (value: string) => void;
  /** Input placeholder and accessible name. Defaults to `Search ISC2...`. */
  placeholder?: string;
  /** Accessible name of the submit button. Defaults to `Search`. */
  submitLabel?: string;
  /** Accessible name of the clear button. Defaults to `Clear search query`. */
  clearLabel?: string;
  /** Native form action. When set, submit lets the browser navigate. */
  action?: string;
  /** Called with the current query when the form submits. */
  onSubmit?: (query: string) => void;
  /** Maximum input length. Defaults to 512. */
  maxLength?: number;
  /** `aria-autocomplete` value. Defaults to `both`. */
  autocomplete?: SiteSearchFormAutocomplete;
  className?: string;
};

const siteSearchFormClass = [
  "w-full",
  "relative",
  "flex",
  "items-center",
] as const;

/** Class string for the search form. */
export function siteSearchFormVariants({
  className,
}: Pick<SiteSearchFormProps, "className"> = {}): string {
  return [...siteSearchFormClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
