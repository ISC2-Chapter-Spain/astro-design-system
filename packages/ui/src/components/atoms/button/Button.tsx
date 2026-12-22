import { Slot } from "@radix-ui/react-slot";
import { type ButtonProps, buttonVariants } from "./types";

const chevronClass = [
  "pointer-events-none",
  "ml-2",
  "h-4",
  "w-4",
  "shrink-0",
  "opacity-0",
  "transition-transform",
  "group-hover:opacity-100",
  "group-aria-expanded:opacity-100",
  "group-aria-expanded:rotate-180",
  "motion-reduce:transition-none",
].join(" ");

function SiteHeaderMenuChevron() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      data-slot="button-chevron"
      viewBox="0 0 16 16"
      fill="none"
      className={chevronClass}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Triggers an action.
 * The public props match the shadcn button: `variant`, `size`, and `asChild`.
 * Fills and text use semantic tokens. Destructive text is white because that pair is the one that clears 4.5:1.
 * The `siteHeaderMenuTrigger` variant adds a chevron after the label and defaults `type` to `button`; the owner passes `aria-expanded` and `aria-controls`.
 */
export function Button({
  variant,
  size,
  asChild = false,
  className,
  children,
  type,
  "data-slot": slot,
  ...rest
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const menuTrigger = variant === "siteHeaderMenuTrigger";
  const content =
    menuTrigger && !asChild ? (
      <>
        {children}
        <SiteHeaderMenuChevron />
      </>
    ) : (
      children
    );
  return (
    <Comp
      {...rest}
      type={type ?? (menuTrigger && !asChild ? "button" : undefined)}
      data-slot={slot ?? "button"}
      className={buttonVariants({ variant, size, className })}
    >
      {content}
    </Comp>
  );
}
