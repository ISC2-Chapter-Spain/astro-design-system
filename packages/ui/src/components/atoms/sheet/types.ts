const sheetTriggerClass = [
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
] as const;

const sheetOverlayClass = [
  "fixed",
  "inset-0",
  "z-50",
  "bg-foreground/80",
] as const;

const sheetContentClass = [
  "fixed",
  "z-50",
  "bg-background",
  "text-foreground",
  "shadow-lg",
] as const;

/** Inner spacing of a padded panel. A flush panel lays out its own padding. */
const sheetContentPaddingClass = ["gap-4", "p-6"] as const;

const sheetSideClass = {
  top: ["inset-x-0", "top-0", "border-b", "border-border"],
  bottom: ["inset-x-0", "bottom-0", "border-t", "border-border"],
  left: ["inset-y-0", "left-0", "h-full"],
  right: ["inset-y-0", "right-0", "h-full"],
} as const;

/** Width and edge rule of a side panel. `wide` is the near-full-width drawer. */
const sheetSideWidthClass = {
  default: {
    top: [],
    bottom: [],
    left: ["w-3/4", "border-r", "border-border", "sm:max-w-sm"],
    right: ["w-3/4", "border-l", "border-border", "sm:max-w-sm"],
  },
  wide: {
    top: [],
    bottom: [],
    left: [
      "w-[calc(100dvw-2.5rem)]",
      "border-r",
      "border-border",
      "sm:max-w-[34rem]",
    ],
    right: [
      "w-[calc(100dvw-2.5rem)]",
      "border-l",
      "border-border",
      "sm:max-w-[34rem]",
    ],
  },
} as const;

const sheetCloseClass = [
  "absolute",
  "right-4",
  "top-4",
  "rounded-sm",
  "opacity-70",
  "ring-offset-background",
  "transition-opacity",
  "hover:opacity-100",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "focus-visible:ring-offset-2",
  "disabled:pointer-events-none",
  "data-[state=open]:bg-secondary",
] as const;

const sheetHeaderClass = [
  "flex",
  "flex-col",
  "space-y-2",
  "text-center",
  "sm:text-left",
] as const;

const sheetFooterClass = [
  "flex",
  "flex-col-reverse",
  "sm:flex-row",
  "sm:justify-end",
  "sm:space-x-2",
] as const;

const sheetTitleClass = [
  "text-lg",
  "font-semibold",
  "text-foreground",
] as const;

const sheetDescriptionClass = ["text-sm", "text-muted-foreground"] as const;

export type SheetSide = keyof typeof sheetSideClass;

/** Width preset of the panel. `wide` leaves a narrow gutter below `sm`. */
export type SheetSize = keyof typeof sheetSideWidthClass;

export type SheetClassProps = {
  className?: string;
  side?: SheetSide;
  size?: SheetSize;
  /**
   * Keep the panel's own gap and padding. Pass false for a flush panel that
   * lays out its padding and gaps around its content. Defaults to true.
   */
  padded?: boolean;
};

function join(base: readonly string[], className: string | undefined): string {
  return [...base, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}

function sideClasses(side: SheetSide, size: SheetSize): readonly string[] {
  const edges = sheetSideClass[side];
  if (!edges) {
    throw new Error(`Invalid sheet side: ${side}`);
  }
  const widths = sheetSideWidthClass[size]?.[side];
  if (!widths) {
    throw new Error(`Invalid sheet size: ${size}`);
  }
  return [...edges, ...widths];
}

/** Class string for a bare trigger. The focus ring uses the ring token. */
export function sheetTriggerVariants({
  className,
}: Pick<SheetClassProps, "className"> = {}): string {
  return join(sheetTriggerClass, className);
}

/** Class string for the dimmed page behind the panel. */
export function sheetOverlayVariants({
  className,
}: Pick<SheetClassProps, "className"> = {}): string {
  return join(sheetOverlayClass, className);
}

/**
 * Class string for the panel. `side` defaults to the right edge and `size` to
 * the narrow default panel.
 */
export function sheetContentVariants({
  className,
  side = "right",
  size = "default",
  padded = true,
}: SheetClassProps = {}): string {
  return join(
    [
      ...sheetContentClass,
      ...(padded ? sheetContentPaddingClass : []),
      ...sideClasses(side, size),
    ],
    className,
  );
}

/** Class string for the built-in close control. */
export function sheetCloseVariants({
  className,
}: Pick<SheetClassProps, "className"> = {}): string {
  return join(sheetCloseClass, className);
}

/** Class string for the title block. */
export function sheetHeaderVariants({
  className,
}: Pick<SheetClassProps, "className"> = {}): string {
  return join(sheetHeaderClass, className);
}

/** Class string for the action row. */
export function sheetFooterVariants({
  className,
}: Pick<SheetClassProps, "className"> = {}): string {
  return join(sheetFooterClass, className);
}

/** Class string for the dialog name. The text is the foreground token. */
export function sheetTitleVariants({
  className,
}: Pick<SheetClassProps, "className"> = {}): string {
  return join(sheetTitleClass, className);
}

/** Class string for the supporting text. The text is the muted foreground token. */
export function sheetDescriptionVariants({
  className,
}: Pick<SheetClassProps, "className"> = {}): string {
  return join(sheetDescriptionClass, className);
}
