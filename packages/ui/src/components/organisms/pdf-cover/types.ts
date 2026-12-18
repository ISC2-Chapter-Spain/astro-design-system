const pdfCoverClass = ["w-full", "max-w-xl"] as const;

export type PdfCoverProps = {
  /** Id of the PDF page. Omitted when the caller does not need one. */
  id?: string;
  /** Id of the cover body region. Omitted when the caller does not need one. */
  bodyId?: string;
  /** Page proportion. Defaults to A4. */
  format?: PdfDocumentFormat;
  /** Home destination for the brand mark. */
  homeHref: string;
  /** Chapter logo source. The caller hosts the asset. */
  logoSrc: string;
  /** Meaningful alt for the logo. The caller supplies the language. */
  logoAlt: string;
  /** Cover title. The caller supplies the language. */
  title: string;
  /** Supporting line under the title. The caller supplies the language. */
  subtitle: string;
  /** Optional date line in the footer. The caller supplies the language. */
  date?: string;
  className?: string;
};

/** Class string for the PDF cover frame. */
export function pdfCoverVariants({
  className,
}: Pick<PdfCoverProps, "className"> = {}): string {
  return [...pdfCoverClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

const pdfCoverFormatClass = {
  a4: "aspect-[210/297]",
  letter: "aspect-[17/22]",
} as const;

const pdfCoverPageClass = [
  "flex",
  "w-full",
  "max-w-xl",
  "flex-col",
  "overflow-hidden",
  "bg-background",
  "font-sans",
  "shadow-none",
] as const;

export type PdfDocumentFormat = keyof typeof pdfCoverFormatClass;

/** Class string for the PDF page frame inside the organism. */
export function pdfCoverPageVariants({
  format = "a4",
  className,
}: Pick<PdfCoverProps, "format" | "className"> = {}): string {
  const proportion = pdfCoverFormatClass[format];
  if (!proportion) {
    throw new Error(`PdfCover format ${format} is not supported.`);
  }
  return [...pdfCoverPageClass, proportion, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
