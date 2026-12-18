import { Stack } from "../../particles/stack";
import {
  type PdfContentSectionProps,
  pdfContentSectionPageVariants,
  pdfContentSectionVariants,
} from "./types";

/**
 * Renders a PDF interior content page on its own page frame.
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
      <div
        id={id}
        data-slot="pdf-document-shell"
        className={pdfContentSectionPageVariants({ format })}
      >
        {headerLabel ? (
          <div data-slot="pdf-document-shell-header">
            <p
              data-slot="pdf-content-section-header"
              className="w-full p-6 font-sans text-sm text-foreground"
            >
              {headerLabel}
            </p>
          </div>
        ) : null}
        <div
          id={bodyId}
          data-slot="pdf-document-shell-body"
          className="flex min-h-0 w-full flex-1 flex-col"
        >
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
        </div>
        {pageLabel ? (
          <div data-slot="pdf-document-shell-footer">
            <p
              data-slot="pdf-content-section-page"
              className="w-full p-6 font-sans text-sm text-foreground"
            >
              {pageLabel}
            </p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
