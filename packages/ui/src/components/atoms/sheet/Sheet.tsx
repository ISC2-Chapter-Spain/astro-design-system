import {
  Close,
  Content,
  Description,
  Overlay,
  Portal,
  Root,
  Title,
  Trigger,
} from "@radix-ui/react-dialog";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import {
  type SheetSide,
  type SheetSize,
  sheetCloseVariants,
  sheetContentVariants,
  sheetDescriptionVariants,
  sheetFooterVariants,
  sheetHeaderVariants,
  sheetOverlayVariants,
  sheetTitleVariants,
  sheetTriggerVariants,
} from "./types";

/**
 * Slides a panel in from one edge.
 * The parts match the shadcn sheet, which is a dialog. The panel uses the background token.
 * The close mark is inline, so the sheet does not take an icon package.
 */
export function Sheet(props: ComponentPropsWithoutRef<typeof Root>) {
  return <Root {...props} />;
}

export function SheetTrigger({
  className,
  asChild = false,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Trigger>, "style">) {
  return (
    <Trigger
      {...rest}
      asChild={asChild}
      data-slot={asChild ? undefined : "sheet-trigger"}
      className={asChild ? className : sheetTriggerVariants({ className })}
    />
  );
}

export function SheetClose({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Close>, "style">) {
  return <Close {...rest} data-slot="sheet-close" className={className} />;
}

export function SheetPortal(props: ComponentPropsWithoutRef<typeof Portal>) {
  return <Portal {...props} />;
}

export function SheetOverlay({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Overlay>, "style">) {
  return (
    <Overlay
      {...rest}
      data-slot="sheet-overlay"
      className={sheetOverlayVariants({ className })}
    />
  );
}

function CloseMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function SheetContent({
  className,
  children,
  side = "right",
  size = "default",
  padded = true,
  closeLabel = "Close",
  hideClose = false,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Content>, "style"> & {
  children?: ReactNode;
  side?: SheetSide;
  size?: SheetSize;
  /**
   * Keep the panel's own gap and padding. Pass false for a flush panel that
   * lays out its own spacing. Defaults to true.
   */
  padded?: boolean;
  closeLabel?: string;
  /**
   * Drops the built-in close control, for a panel that renders its own close
   * inside its layout. Defaults to false so every existing panel keeps it.
   */
  hideClose?: boolean;
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <Content
        {...rest}
        data-slot="sheet-content"
        className={sheetContentVariants({ className, side, size, padded })}
      >
        {hideClose ? null : (
          <SheetClose className={sheetCloseVariants()}>
            <CloseMark />
            <span className="sr-only">{closeLabel}</span>
          </SheetClose>
        )}
        {children}
      </Content>
    </SheetPortal>
  );
}

export function SheetHeader({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<"div">, "style">) {
  return (
    <div
      {...rest}
      data-slot="sheet-header"
      className={sheetHeaderVariants({ className })}
    />
  );
}

export function SheetFooter({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<"div">, "style">) {
  return (
    <div
      {...rest}
      data-slot="sheet-footer"
      className={sheetFooterVariants({ className })}
    />
  );
}

export function SheetTitle({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Title>, "style">) {
  return (
    <Title
      {...rest}
      data-slot="sheet-title"
      className={sheetTitleVariants({ className })}
    />
  );
}

export function SheetDescription({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Description>, "style">) {
  return (
    <Description
      {...rest}
      data-slot="sheet-description"
      className={sheetDescriptionVariants({ className })}
    />
  );
}
