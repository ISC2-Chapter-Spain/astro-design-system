import type { ReactNode } from "react";

const pdfDocumentShellClass = [
  "flex",
  "w-full",
  "max-w-xl",
  "flex-col",
  "overflow-hidden",
  "bg-background",
  "font-sans",
  "shadow-none",
] as const;

const formatClass = {
  a4: "aspect-[210/297]",
  letter: "aspect-[17/22]",
} as const;

export type PdfDocumentFormat = keyof typeof formatClass;

export type PdfDocumentShellProps = {
  /** Id of the page. Omitted when the caller does not need one. */
  id?: string;
  /** Id of the body region. Omitted when the caller does not need one. */
  bodyId?: string;
  /** Page proportion. A4 is the ISO sheet. Letter is the US sheet. Defaults to A4. */
  format?: PdfDocumentFormat;
  /** Running header. The caller supplies it. */
  header?: ReactNode;
  /** Page body. The caller supplies the cover or the interior. */
  body?: ReactNode;
  /** Running footer. The caller supplies it. */
  footer?: ReactNode;
  className?: string;
};

/** Class string for the PDF page frame. */
export function pdfDocumentShellVariants({
  format = "a4",
  className,
}: Pick<PdfDocumentShellProps, "format" | "className"> = {}): string {
  const proportion = formatClass[format];
  if (!proportion) {
    throw new Error(`PdfDocumentShell format ${format} is not supported.`);
  }
  return [...pdfDocumentShellClass, proportion, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
