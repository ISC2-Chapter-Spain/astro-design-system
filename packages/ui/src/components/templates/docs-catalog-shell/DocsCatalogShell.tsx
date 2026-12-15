import { type DocsCatalogShellProps, docsCatalogShellVariants } from "./types";

/**
 * Frames the /ds catalog as header, sidebar, and main slots.
 * The caller supplies every region. The shell does not render catalog copy.
 */
export function DocsCatalogShell({
  id,
  mainId,
  header,
  sidebar,
  main,
  className,
}: DocsCatalogShellProps) {
  return (
    <div
      id={id}
      data-slot="docs-catalog-shell"
      className={docsCatalogShellVariants({ className })}
    >
      {header != null ? (
        <div data-slot="docs-catalog-shell-header" className="relative pt-28">
          {header}
        </div>
      ) : null}
      <div
        data-slot="docs-catalog-shell-body"
        className="flex w-full flex-1 flex-col md:flex-row"
      >
        {sidebar != null ? (
          <div
            data-slot="docs-catalog-shell-sidebar"
            className="flex w-full flex-col md:w-64 md:shrink-0"
          >
            {sidebar}
          </div>
        ) : null}
        <main
          id={mainId}
          data-slot="docs-catalog-shell-main"
          className="flex w-full min-w-0 flex-1 flex-col md:w-auto"
        >
          {main}
        </main>
      </div>
    </div>
  );
}
