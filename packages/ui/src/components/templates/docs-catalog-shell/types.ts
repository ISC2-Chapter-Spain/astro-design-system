import type { ReactNode } from "react";

const docsCatalogShellClass = [
  "flex",
  "min-h-screen",
  "w-full",
  "flex-col",
  "bg-background",
] as const;

export type DocsCatalogShellProps = {
  /** Id of the root. Omitted when the caller does not need one. */
  id?: string;
  /** Id of the main landmark, so a skip link can target it. */
  mainId?: string;
  /** Top region. The caller supplies the catalog chrome. */
  header?: ReactNode;
  /** Side region. The caller supplies the catalog navigation. */
  sidebar?: ReactNode;
  /** Entry region. The caller supplies the catalog page. */
  main?: ReactNode;
  className?: string;
};

/** Class string for the docs catalog frame. */
export function docsCatalogShellVariants({
  className,
}: Pick<DocsCatalogShellProps, "className"> = {}): string {
  return [...docsCatalogShellClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
