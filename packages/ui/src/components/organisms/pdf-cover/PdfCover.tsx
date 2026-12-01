import { Stack } from "../../particles/stack";
import { PdfDocumentShell } from "../../templates/pdf-document-shell";
import { type PdfCoverProps, pdfCoverVariants } from "./types";

/**
 * Composes a PDF cover page on PdfDocumentShell.
 * Brand mark, title, subtitle, and optional date come from the caller. The cover does not call a print vendor.
 */
export function PdfCover({
  id,
  bodyId,
  format,
  homeHref,
  logoSrc,
  logoAlt,
  title,
  subtitle,
  date,
  className,
}: PdfCoverProps) {
  return (
    <article data-slot="pdf-cover" className={pdfCoverVariants({ className })}>
      <PdfDocumentShell
        id={id}
        bodyId={bodyId}
        format={format}
        header={
          <div
            data-slot="pdf-cover-brand"
            className="flex w-full items-start p-6"
          >
            <a
              href={homeHref}
              data-slot="pdf-cover-home"
              className="inline-flex w-fit"
            >
              <img
                data-slot="pdf-cover-logo"
                src={logoSrc}
                alt={logoAlt}
                className="h-10 w-auto"
              />
            </a>
          </div>
        }
        body={
          <Stack
            gap={4}
            className="mt-auto w-full justify-end p-6 text-foreground"
          >
            <h1 className="font-sans text-3xl font-semibold text-foreground">
              {title}
            </h1>
            <p className="font-sans text-base text-foreground">{subtitle}</p>
          </Stack>
        }
        footer={
          date ? (
            <p
              data-slot="pdf-cover-date"
              className="w-full p-6 font-sans text-sm text-foreground"
            >
              {date}
            </p>
          ) : null
        }
      />
    </article>
  );
}
