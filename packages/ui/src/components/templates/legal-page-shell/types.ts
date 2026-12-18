import type { ReactNode } from "react";

const legalPageShellClass = [
  "mx-auto",
  "flex",
  "w-full",
  "max-w-5xl",
  "flex-col",
  "gap-6",
  "px-4",
  "py-10",
] as const;

const legalPageShellBodyClass = [
  "flex",
  "flex-col",
  "gap-8",
  "lg:flex-row",
  "lg:items-start",
  "lg:gap-12",
] as const;

/** One table-of-contents entry. The id must match a heading the caller renders. */
export type LegalPageSection = {
  /** Element id of the section heading. */
  id: string;
  /** Prepared link label. */
  label: string;
};

export type LegalPageShellProps = {
  /** Page title. Rendered once as the h1. */
  title: string;
  /** Prepared label of the date line, for example "Last updated". */
  updatedLabel?: string;
  /** Prepared date line, already formatted by the caller. */
  updatedDate?: string;
  /** Table-of-contents entries. Omitted leaves no nav in the page. */
  sections?: readonly LegalPageSection[];
  /** Accessible name of the table-of-contents nav. */
  tocLabel?: string;
  /** Banner region. The caller supplies the header organism. */
  header?: ReactNode;
  /** Closing region. The caller supplies the footer organism. */
  footer?: ReactNode;
  /** Body headings and blocks. Rendered inside the prose container. */
  children?: ReactNode;
  /** Id of the root. Omitted when the caller does not need one. */
  id?: string;
  className?: string;
};

/** Class string for the shell content column. */
export function legalPageShellVariants({
  className,
}: Pick<LegalPageShellProps, "className"> = {}): string {
  return [...legalPageShellClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the row that holds the table of contents and the body. */
export function legalPageShellBodyVariants(): string {
  return legalPageShellBodyClass.join(" ");
}
