import { useId } from "react";
import { Link } from "../../atoms/link";
import {
  type CertificationHeaderProps,
  certificationHeaderVariants,
} from "./types";

/**
 * Certification band: the certification's own color behind its name and the page action.
 * The page owns the h1, so the band labels itself with an h2. Every string, the name
 * included, comes from the caller; the color comes from the certification token group and
 * never from a prop or a className.
 */
export function CertificationHeader({
  certification,
  title,
  actionLabel,
  actionHref,
  description,
  id,
  className,
}: CertificationHeaderProps) {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  return (
    <section
      data-slot="certification-header"
      aria-labelledby={titleId}
      className={certificationHeaderVariants({ certification, className })}
    >
      <div
        data-slot="certification-header-content"
        className="min-w-0 sm:flex sm:items-center sm:justify-between sm:gap-8"
      >
        <div className="min-w-0">
          <h2
            id={titleId}
            data-slot="certification-header-title"
            className="text-2xl leading-tight font-bold tracking-tight break-words sm:text-3xl"
          >
            {title}
          </h2>
          {description ? (
            <p
              data-slot="certification-header-description"
              className="mt-2 max-w-prose text-base leading-relaxed"
            >
              {description}
            </p>
          ) : null}
        </div>
        <Link
          data-slot="certification-header-action"
          href={actionHref}
          underline={false}
          className="inline-flex w-full shrink-0 items-center justify-center rounded-sm border border-current px-4 py-2 text-sm font-semibold text-inherit! focus-visible:ring-0! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current sm:w-auto"
        >
          {actionLabel}
        </Link>
      </div>
    </section>
  );
}
