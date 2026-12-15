import {
  type MarketingPageShellProps,
  marketingPageShellVariants,
} from "./types";

/**
 * Frames a marketing page as header, main, and footer slots.
 * The caller supplies every region. The shell does not render chapter copy.
 */
export function MarketingPageShell({
  id,
  mainId,
  header,
  main,
  footer,
  className,
}: MarketingPageShellProps) {
  return (
    <div
      id={id}
      data-slot="marketing-page-shell"
      className={marketingPageShellVariants({ className })}
    >
      {header != null ? (
        <div data-slot="marketing-page-shell-header" className="relative pt-28">
          {header}
        </div>
      ) : null}
      <main
        id={mainId}
        data-slot="marketing-page-shell-main"
        className="flex flex-1 flex-col"
      >
        {main}
      </main>
      {footer != null ? (
        <div data-slot="marketing-page-shell-footer">{footer}</div>
      ) : null}
    </div>
  );
}
