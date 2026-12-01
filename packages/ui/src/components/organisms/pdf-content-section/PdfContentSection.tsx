import { Stack } from "../../particles/stack";
import { PdfDocumentShell } from "../../templates/pdf-document-shell";
import {
  type PdfContentSectionProps,
  pdfContentSectionVariants,
} from "./types";

/**
 * Composes a PDF interior content page on PdfDocumentShell.
 * Heading, body slot, and optional bullets come from the caller. The section does not call a print vendor.
 */
export function PdfContentSection({
  id,
  bodyId,
  format,
  headerLabel,
  heading,
  body,
  bullets,
  pageLabel,
  className,
}: PdfContentSectionProps) {
  const items = bullets ?? [];
  return (
    <article
      data-slot="pdf-content-section"
      className={pdfContentSectionVariants({ className })}
    >
      <PdfDocumentShell
        id={id}
        bodyId={bodyId}
        format={format}
        header={
          headerLabel ? (
            <p
              data-slot="pdf-content-section-header"
              className="w-full p-6 font-sans text-sm text-foreground"
            >
              {headerLabel}
            </p>
          ) : null
        }
        body={
          <Stack gap={4} className="w-full p-6 text-foreground">
            <h1 className="font-sans text-2xl font-semibold text-foreground">
              {heading}
            </h1>
            {body ? (
              <div
                data-slot="pdf-content-section-body"
                className="font-sans text-base text-foreground"
              >
                {body}
              </div>
            ) : null}
            {items.length > 0 ? (
              <ul
                data-slot="pdf-content-section-bullets"
                className="flex list-disc flex-col gap-2 ps-5 font-sans text-base text-foreground"
              >
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </Stack>
        }
        footer={
          pageLabel ? (
            <p
              data-slot="pdf-content-section-page"
              className="w-full p-6 font-sans text-sm text-foreground"
            >
              {pageLabel}
            </p>
          ) : null
        }
      />
    </article>
  );
}
