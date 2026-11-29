import { type PdfDocumentShellProps, pdfDocumentShellVariants } from "./types";

/**
 * Frames one PDF page as a proportion and three regions.
 * The caller supplies the header, body, and footer. The shell does not render a file.
 */
export function PdfDocumentShell({
  id,
  bodyId,
  format,
  header,
  body,
  footer,
  className,
}: PdfDocumentShellProps) {
  return (
    <div
      id={id}
      data-slot="pdf-document-shell"
      className={pdfDocumentShellVariants({ format, className })}
    >
      {header != null ? (
        <div data-slot="pdf-document-shell-header">{header}</div>
      ) : null}
      <div
        id={bodyId}
        data-slot="pdf-document-shell-body"
        className="flex min-h-0 w-full flex-1 flex-col"
      >
        {body}
      </div>
      {footer != null ? (
        <div data-slot="pdf-document-shell-footer">{footer}</div>
      ) : null}
    </div>
  );
}
