/** Title and description block that can open the left side of a SiteHeaderMenu. */
export type SiteHeaderMenuInfoProps = {
  /** Block title. The caller supplies the language. */
  title: string;
  /** Block description under the title. The caller supplies the language. */
  description: string;
  /** Extra classes appended to the block root. */
  className?: string;
};

const siteHeaderMenuInfoBaseClass = ["flex", "flex-col"] as const;

/** Title class. The block title is always a level-two heading. */
export const siteHeaderMenuInfoTitleClass = "body-l";

/** Description class. It sits one spacing step under the title. */
export const siteHeaderMenuInfoDescriptionClass = "body-s mt-2";

/** Class string for the menu info block: fluid column, no fixed width cap. */
export function siteHeaderMenuInfoVariants({
  className,
}: Pick<SiteHeaderMenuInfoProps, "className"> = {}): string {
  return [...siteHeaderMenuInfoBaseClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
