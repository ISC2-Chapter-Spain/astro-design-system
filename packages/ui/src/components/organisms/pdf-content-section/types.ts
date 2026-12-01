import type { ReactNode } from "react";
import type { PdfDocumentFormat } from "../../templates/pdf-document-shell";

const pdfContentSectionClass = ["w-full", "max-w-xl"] as const;

export type PdfContentSectionProps = {
  /** Id of the PdfDocumentShell page. Omitted when the caller does not need one. */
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
