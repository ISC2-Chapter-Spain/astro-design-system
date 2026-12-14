const siteSearchFormClass = [
  "flex",
  "flex-wrap",
  "items-center",
  "gap-2",
] as const;

const siteSearchFormTriggerClass = [
  "inline-flex",
  "items-center",
  "gap-2",
  "rounded-sm",
  "text-sm",
  "font-medium",
  "text-foreground",
  "transition-colors",
  "hover:text-foreground/80",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
] as const;

const siteSearchFormPanelClass = [
  "flex",
  "w-full",
  "flex-col",
  "gap-2",
] as const;

export type SiteSearchFormProps = {
  /** Text and accessible name of the trigger that opens the panel. */
  triggerLabel: string;
  /** Text of the control that closes the panel and returns focus to the trigger. */
  closeLabel: string;
  /** Accessible name of the search landmark and of the input inside it. */
  label: string;
  /** Submit button text. The caller supplies the language. */
  submitLabel: string;
  placeholder?: string;
  /** Called with the trimmed query when the form is submitted. */
  onSearch?: (query: string) => void;
  /** Renders the panel open on first paint. Defaults to `false`. */
  defaultOpen?: boolean;
  className?: string;
};

/** Class string for the search form organism. */
export function siteSearchFormVariants({
  className,
}: Pick<SiteSearchFormProps, "className"> = {}): string {
  return [...siteSearchFormClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

/** Class string for the trigger and the close control. */
export function siteSearchFormTriggerVariants(): string {
  return siteSearchFormTriggerClass.join(" ");
}

/** Class string for the panel holding the form. */
export function siteSearchFormPanelVariants(): string {
  return siteSearchFormPanelClass.join(" ");
}
