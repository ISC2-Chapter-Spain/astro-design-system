import { InsightCard } from "../../molecules/insight-card";
import { MarketingPageShell } from "../marketing-page-shell";
import {
  type InsightsIndexShellProps,
  insightsIndexShellGridVariants,
  insightsIndexShellVariants,
} from "./types";

/**
 * Frames an article listing: page title, optional intro, and one InsightCard per item in the house grid.
 * With no items the shell shows the caller's empty label instead of a grid. The shell renders no chapter copy.
 */
export function InsightsIndexShell({
  title,
  intro,
  items,
  emptyLabel,
  header,
  footer,
  id,
  className,
}: InsightsIndexShellProps) {
  return (
    <MarketingPageShell
      id={id}
      mainId="content"
      header={header}
      footer={footer}
      main={
        <div
          data-slot="insights-index-shell"
          className={insightsIndexShellVariants({ className })}
        >
          <div className="flex flex-col gap-4">
            <h1 className="font-sans text-3xl text-foreground">{title}</h1>
            {intro ? (
              <p
                data-slot="insights-index-shell-intro"
                className="max-w-prose font-sans text-foreground"
              >
                {intro}
              </p>
            ) : null}
          </div>
          {items.length > 0 ? (
            <div
              data-slot="insights-index-shell-grid"
              className={insightsIndexShellGridVariants()}
            >
              {items.map((item) => (
                <InsightCard key={item.href} {...item} />
              ))}
            </div>
          ) : (
            <p
              data-slot="insights-index-shell-empty"
              className="font-sans text-muted-foreground"
            >
              {emptyLabel}
            </p>
          )}
        </div>
      }
    />
  );
}
