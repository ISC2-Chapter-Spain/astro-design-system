import { Link } from "../../atoms/link";
import { Prose } from "../../molecules/prose";
import { MarketingPageShell } from "../marketing-page-shell";
import {
  type LegalPageShellProps,
  legalPageShellBodyVariants,
  legalPageShellVariants,
} from "./types";

/**
 * Frames a long-form policy page: title, prepared date line, optional table of contents and a prose body.
 * The caller supplies the headings and the matching section ids. The shell renders no chapter copy.
 */
export function LegalPageShell({
  title,
  updatedLabel,
  updatedDate,
  sections,
  tocLabel,
  header,
  footer,
  children,
  id,
  className,
}: LegalPageShellProps) {
  const entries = sections ?? [];
  const updated =
    updatedLabel && updatedDate ? `${updatedLabel} ${updatedDate}` : null;

  return (
    <MarketingPageShell
      id={id}
      mainId="content"
      header={header}
      footer={footer}
      main={
        <div
          data-slot="legal-page-shell"
          className={legalPageShellVariants({ className })}
        >
          <div className="flex flex-col gap-2">
            <h1 className="font-sans text-3xl text-foreground">{title}</h1>
            {updated ? (
              <p
                data-slot="legal-page-shell-updated"
                className="font-sans text-sm text-muted-foreground"
              >
                {updated}
              </p>
            ) : null}
          </div>
          <div className={legalPageShellBodyVariants()}>
            {entries.length > 0 ? (
              <nav
                data-slot="legal-page-shell-toc"
                aria-label={tocLabel}
                className="flex flex-col gap-3 lg:w-56 lg:shrink-0"
              >
                <ul className="flex flex-col gap-2 font-sans text-sm">
                  {entries.map((section) => (
                    <li key={section.id}>
                      <Link href={`#${section.id}`} variant="foreground">
                        {section.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
            <div data-slot="legal-page-shell-body" className="min-w-0 flex-1">
              <Prose className="mx-auto">{children}</Prose>
            </div>
          </div>
        </div>
      }
    />
  );
}
