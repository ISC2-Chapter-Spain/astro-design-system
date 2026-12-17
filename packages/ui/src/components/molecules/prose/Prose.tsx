import { type ProseProps, proseVariants } from "./types";

/**
 * Long-form typography container for article and policy bodies.
 * The caller supplies all markup: the container renders the children unchanged and adds no text.
 * Elements are styled through descendant rules, so a nested heading, paragraph or table picks up the house look.
 */
export function Prose({
  children,
  id,
  className,
  as: Comp = "div",
}: ProseProps) {
  return (
    <Comp data-slot="prose" id={id} className={proseVariants({ className })}>
      {children}
    </Comp>
  );
}
