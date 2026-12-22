import { Image } from "../../atoms/image";
import { Link } from "../../atoms/link";
import { Stack } from "../../particles/stack";
import {
  type PdfCoverProps,
  pdfCoverPageVariants,
  pdfCoverVariants,
} from "./types";

/**
 * Renders a PDF cover page on its own page frame.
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
      <div
        id={id}
        data-slot="pdf-document-shell"
        className={pdfCoverPageVariants({ format })}
      >
        <div data-slot="pdf-document-shell-header">
          <div
            data-slot="pdf-cover-brand"
            className="flex w-full items-start p-6"
          >
            <Link
              href={homeHref}
              underline={false}
              data-slot="pdf-cover-home"
              className="inline-flex w-fit"
            >
              <Image
                data-slot="pdf-cover-logo"
                src={logoSrc}
                alt={logoAlt}
                loading="eager"
                className="h-10 w-auto max-w-none!"
              />
            </Link>
          </div>
        </div>
        <div
          id={bodyId}
          data-slot="pdf-document-shell-body"
          className="flex min-h-0 w-full flex-1 flex-col"
        >
          <Stack
            gap={4}
            className="mt-auto w-full justify-end p-6 text-foreground"
          >
            <h1 className="font-sans text-3xl font-semibold text-foreground">
              {title}
            </h1>
            <p className="font-sans text-base text-foreground">{subtitle}</p>
          </Stack>
        </div>
        {date ? (
          <div data-slot="pdf-document-shell-footer">
            <p
              data-slot="pdf-cover-date"
              className="w-full p-6 font-sans text-sm text-foreground"
            >
              {date}
            </p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
