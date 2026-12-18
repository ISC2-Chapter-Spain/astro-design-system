import { Fragment } from "react";
import { Link } from "../../atoms/link";
import { Prose } from "../../molecules/prose";
import { MarketingPageShell } from "../marketing-page-shell";
import {
  type InsightsArticleShellLink,
  type InsightsArticleShellProps,
  insightsArticleShellMetaVariants,
  insightsArticleShellNavListVariants,
  insightsArticleShellVariants,
} from "./types";

const metaSeparator = "·";

/**
 * Frames a single article: category line, title, prepared metadata row, optional cover,
 * the body inside Prose and the optional previous/next navigation.
 * The shell injects no heading other than the h1, and renders no chapter copy.
 */
export function InsightsArticleShell({
  title,
  category,
  author,
  date,
  readingTime,
  cover,
  previous,
  next,
  navLabel,
  header,
  footer,
  children,
  id,
  className,
}: InsightsArticleShellProps) {
  if (cover && cover.alt.trim() === "") {
    throw new Error(
      "InsightsArticleShell cover image requires a non-empty alt.",
    );
  }
  const navEntries = [previous, next].filter(
    (entry): entry is InsightsArticleShellLink => Boolean(entry),
  );
  if (navEntries.length > 0 && !navLabel?.trim()) {
    throw new Error(
      "InsightsArticleShell previous/next navigation requires navLabel.",
    );
  }
  const metaPieces = [author, date, readingTime].filter(
    (piece): piece is string => Boolean(piece),
  );

  return (
    <MarketingPageShell
      id={id}
      mainId="content"
      header={header}
      footer={footer}
      main={
        <article
          data-slot="insights-article-shell"
          className={insightsArticleShellVariants({ className })}
        >
          <header className="flex flex-col gap-4">
            {category ? (
              <p
                data-slot="insights-article-shell-category"
                className="font-sans text-sm font-semibold tracking-wide text-muted-foreground uppercase"
              >
                {category}
              </p>
            ) : null}
            <h1 className="font-sans text-3xl text-foreground">{title}</h1>
            {metaPieces.length > 0 ? (
              <div
                data-slot="insights-article-shell-meta"
                className={insightsArticleShellMetaVariants()}
              >
                {metaPieces.map((piece, index) => (
                  <Fragment key={`${index}-${piece}`}>
                    {index > 0 ? (
                      <span aria-hidden="true">{metaSeparator}</span>
                    ) : null}
                    <span data-slot="insights-article-shell-meta-item">
                      {piece}
                    </span>
                  </Fragment>
                ))}
              </div>
            ) : null}
          </header>
          {cover ? (
            <figure
              data-slot="insights-article-shell-cover"
              className="overflow-hidden rounded-sm"
            >
              <img
                src={cover.src}
                alt={cover.alt}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </figure>
          ) : null}
          <Prose className="mx-auto">{children}</Prose>
          {navEntries.length > 0 ? (
            <nav
              data-slot="insights-article-shell-nav"
              aria-label={navLabel}
              className="border-t border-border pt-6 font-sans"
            >
              <ul
                data-slot="insights-article-shell-nav-list"
                className={insightsArticleShellNavListVariants()}
              >
                {navEntries.map((entry) => (
                  <li key={entry.href}>
                    <Link variant="foreground" href={entry.href}>
                      {entry.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </article>
      }
    />
  );
}
