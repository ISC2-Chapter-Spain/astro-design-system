const selectTriggerClass = [
  "flex",
  "w-fit",
  "items-center",
  "justify-between",
  "gap-2",
  "rounded-md",
  "border",
  "border-input",
  "bg-transparent",
  "px-3",
  "py-2",
  "text-sm",
  "whitespace-nowrap",
  "text-foreground",
  "outline-none",
  "focus-visible:border-ring",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:pointer-events-none",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
  "aria-invalid:border-destructive",
  "aria-invalid:ring-destructive",
  "data-[placeholder]:text-muted-foreground",
  "data-[size=default]:h-9",
  "data-[size=sm]:h-8",
  "[&_svg]:pointer-events-none",
  "[&_svg]:size-4",
  "[&_svg]:shrink-0",
  "[&_svg]:text-muted-foreground",
] as const;

const selectContentClass = [
  "relative",
  "z-50",
  "max-h-[var(--radix-select-content-available-height)]",
  "min-w-32",
  "overflow-x-hidden",
  "overflow-y-auto",
  "rounded-md",
  "border",
  "border-border",
  "bg-popover",
  "text-popover-foreground",
  "shadow-md",
  "origin-[var(--radix-select-content-transform-origin)]",
] as const;

const selectContentPopperClass = [
  "data-[side=bottom]:translate-y-1",
  "data-[side=left]:-translate-x-1",
  "data-[side=right]:translate-x-1",
  "data-[side=top]:-translate-y-1",
] as const;

const selectViewportClass = ["p-1"] as const;

const selectViewportPopperClass = [
  "h-[var(--radix-select-trigger-height)]",
  "w-full",
  "min-w-[var(--radix-select-trigger-width)]",
  "scroll-my-1",
] as const;

const selectLabelClass = [
  "px-2",
  "py-1.5",
  "text-xs",
  "text-muted-foreground",
] as const;

const selectItemClass = [
  "relative",
  "flex",
  "w-full",
  "cursor-default",
  "select-none",
  "items-center",
  "gap-2",
  "rounded-sm",
  "py-1.5",
  "pr-8",
  "pl-2",
  "text-sm",
  "outline-none",
  "focus:bg-accent",
  "focus:text-accent-foreground",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "data-[disabled]:pointer-events-none",
  "data-[disabled]:opacity-50",
  "[&_svg]:pointer-events-none",
  "[&_svg]:size-4",
  "[&_svg]:shrink-0",
] as const;

const selectSeparatorClass = ["-mx-1", "my-1", "h-px", "bg-border"] as const;

const selectScrollButtonClass = [
  "flex",
  "cursor-default",
  "items-center",
  "justify-center",
  "py-1",
] as const;

const selectSizes = ["default", "sm"] as const;
const selectPositions = ["item-aligned", "popper"] as const;

export type SelectSize = (typeof selectSizes)[number];
export type SelectPosition = (typeof selectPositions)[number];

export type SelectClassProps = {
  className?: string;
  size?: SelectSize;
  position?: SelectPosition;
};

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

function assertSize(size: SelectSize): void {
  if (!selectSizes.includes(size)) {
    throw new Error(`Invalid select size: ${size}`);
  }
}

function assertPosition(position: SelectPosition): void {
  if (!selectPositions.includes(position)) {
    throw new Error(`Invalid select position: ${position}`);
  }
}

/**
 * Class string for the select trigger.
 * The border uses the input token. The focus ring uses the ring token.
 * `size` is `default` or `sm`.
 */
export function selectTriggerVariants({
  className,
  size = "default",
}: Pick<SelectClassProps, "className" | "size"> = {}): string {
  assertSize(size);
  return join(selectTriggerClass, className);
}

/** Class string for the option panel. The fill is the popover token. */
export function selectContentVariants({
  className,
  position = "item-aligned",
}: Pick<SelectClassProps, "className" | "position"> = {}): string {
  assertPosition(position);
  const popper =
    position === "popper" ? selectContentPopperClass : ([] as const);
  return join([...selectContentClass, ...popper], className);
}

/** Class string for the option viewport. */
export function selectViewportVariants({
  className,
  position = "item-aligned",
}: Pick<SelectClassProps, "className" | "position"> = {}): string {
  assertPosition(position);
  const popper =
    position === "popper" ? selectViewportPopperClass : ([] as const);
  return join([...selectViewportClass, ...popper], className);
}

/** Class string for a group label. */
export function selectLabelVariants({
  className,
}: Pick<SelectClassProps, "className"> = {}): string {
  return join(selectLabelClass, className);
}

/** Class string for an option. Focus uses the accent token. */
export function selectItemVariants({
  className,
}: Pick<SelectClassProps, "className"> = {}): string {
  return join(selectItemClass, className);
}

/** Class string for a rule between options. The fill is the border token. */
export function selectSeparatorVariants({
  className,
}: Pick<SelectClassProps, "className"> = {}): string {
  return join(selectSeparatorClass, className);
}

/** Class string for a scroll button. */
export function selectScrollButtonVariants({
  className,
}: Pick<SelectClassProps, "className"> = {}): string {
  return join(selectScrollButtonClass, className);
}
