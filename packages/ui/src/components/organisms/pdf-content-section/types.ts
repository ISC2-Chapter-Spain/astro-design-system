import type { ReactNode } from "react";

const pdfContentSectionClass = ["w-full", "max-w-xl"] as const;

export type PdfContentSectionProps = {
  /** Id of the PDF page. Omitted when the caller does not need one. */
  id?: string;
  /** Id of the content body region. Omitted when the caller does not need one. */
  bodyId?: string;
  /** Page proportion. Defaults to A4. */
  format?: PdfDocumentFormat;
  /** Optional running header label. The caller supplies the language. */
  headerLabel?: string;
  /** Section heading. The caller supplies the language. */
  heading: string;
  /** Body slot under the heading. The caller supplies the language. */
  body?: ReactNode;
  /** Optional bullet list under the body. The caller supplies the language. */
  bullets?: readonly string[];
  /** Optional page label in the footer. The caller supplies the language. */
  pageLabel?: string;
  className?: string;
};

/** Class string for the PDF content page frame. */
export function pdfContentSectionVariants({
  className,
}: Pick<PdfContentSectionProps, "className"> = {}): string {
  return [...pdfContentSectionClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

const pdfContentSectionFormatClass = {
  a4: "aspect-[210/297]",
  letter: "aspect-[17/22]",
} as const;

const pdfContentSectionPageClass = [
  "flex",
  "w-full",
  "max-w-xl",
  "flex-col",
  "overflow-hidden",
  "bg-background",
  "font-sans",
  "shadow-none",
] as const;

export type PdfDocumentFormat = keyof typeof pdfContentSectionFormatClass;

/** Class string for the PDF page frame inside the organism. */
export function pdfContentSectionPageVariants({
  format = "a4",
  className,
}: Pick<PdfContentSectionProps, "format" | "className"> = {}): string {
  const proportion = pdfContentSectionFormatClass[format];
  if (!proportion) {
    throw new Error(`PdfContentSection format ${format} is not supported.`);
  }
  return [...pdfContentSectionPageClass, proportion, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
