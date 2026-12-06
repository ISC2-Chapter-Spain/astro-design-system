import {
  CheckboxItem,
  Content,
  Group,
  Item,
  ItemIndicator,
  Label,
  Portal,
  RadioGroup,
  RadioItem,
  Root,
  Separator,
  Sub,
  SubContent,
  SubTrigger,
  Trigger,
} from "@radix-ui/react-dropdown-menu";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cloneElement, isValidElement } from "react";
import {
  dropdownMenuCheckedItemVariants,
  dropdownMenuContentVariants,
  dropdownMenuItemVariants,
  dropdownMenuLabelVariants,
  dropdownMenuSeparatorVariants,
  dropdownMenuShortcutVariants,
  dropdownMenuSubContentVariants,
  dropdownMenuSubTriggerVariants,
  dropdownMenuTriggerVariants,
} from "./types";

/**
 * Opens a list of actions.
 * The parts match the shadcn dropdown menu. The panel uses the popover token.
 * Item indicators are inline marks, so the menu does not take an icon package.
 */
export function DropdownMenu(props: ComponentPropsWithoutRef<typeof Root>) {
  return <Root {...props} />;
}

/**
 * The trigger is a menu opener, so it ships a caret. The mark is decorative:
 * it is hidden from assistive tech and the accessible name stays the label.
 */
export function DropdownMenuTrigger({
  className,
  asChild = false,
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Trigger>, "style">) {
  return (
    <Trigger
      {...rest}
      asChild={asChild}
      data-slot={asChild ? undefined : "dropdown-menu-trigger"}
      className={
        asChild ? className : dropdownMenuTriggerVariants({ className })
      }
    >
      {withDisclosureCaret(children, asChild)}
    </Trigger>
  );
}

/**
 * Appends the caret to the trigger.
 * When the atom owns the element it renders the mark next to the children.
 * With `asChild` the trigger renders the caller element, and a slot takes a
 * single child, so the mark joins that element's own children instead.
 */
function withDisclosureCaret(children: ReactNode, asChild: boolean): ReactNode {
  if (!asChild) {
    return (
      <>
        {children}
        <DisclosureCaret />
      </>
    );
  }
  if (!isValidElement<{ children?: ReactNode }>(children)) {
    return children;
  }
  return cloneElement(
    children,
    undefined,
    children.props.children,
    <DisclosureCaret />,
  );
}

export function DropdownMenuGroup(
  props: Omit<ComponentPropsWithoutRef<typeof Group>, "style">,
) {
  return <Group {...props} data-slot="dropdown-menu-group" />;
}

export function DropdownMenuPortal(
  props: ComponentPropsWithoutRef<typeof Portal>,
) {
  return <Portal {...props} />;
}

export function DropdownMenuSub(props: ComponentPropsWithoutRef<typeof Sub>) {
  return <Sub {...props} />;
}

export function DropdownMenuRadioGroup(
  props: Omit<ComponentPropsWithoutRef<typeof RadioGroup>, "style">,
) {
  return <RadioGroup {...props} data-slot="dropdown-menu-radio-group" />;
}

export function DropdownMenuContent({
  className,
  sideOffset = 4,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Content>, "style">) {
  return (
    <Portal>
      <Content
        {...rest}
        sideOffset={sideOffset}
        data-slot="dropdown-menu-content"
        className={dropdownMenuContentVariants({ className })}
      />
    </Portal>
  );
}

export function DropdownMenuSubContent({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof SubContent>, "style">) {
  return (
    <SubContent
      {...rest}
      data-slot="dropdown-menu-sub-content"
      className={dropdownMenuSubContentVariants({ className })}
    />
  );
}

export function DropdownMenuItem({
  className,
  inset = false,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Item>, "style"> & {
  inset?: boolean;
}) {
  return (
    <Item
      {...rest}
      data-slot="dropdown-menu-item"
      className={dropdownMenuItemVariants({ className, inset })}
    />
  );
}

export function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof CheckboxItem>, "style">) {
  return (
    <CheckboxItem
      {...rest}
      checked={checked}
      data-slot="dropdown-menu-checkbox-item"
      className={dropdownMenuCheckedItemVariants({ className })}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <ItemIndicator>
          <CheckMark />
        </ItemIndicator>
      </span>
      {children}
    </CheckboxItem>
  );
}

export function DropdownMenuRadioItem({
  className,
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof RadioItem>, "style">) {
  return (
    <RadioItem
      {...rest}
      data-slot="dropdown-menu-radio-item"
      className={dropdownMenuCheckedItemVariants({ className })}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <ItemIndicator>
          <RadioMark />
        </ItemIndicator>
      </span>
      {children}
    </RadioItem>
  );
}

export function DropdownMenuLabel({
  className,
  inset = false,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Label>, "style"> & {
  inset?: boolean;
}) {
  return (
    <Label
      {...rest}
      data-slot="dropdown-menu-label"
      className={dropdownMenuLabelVariants({ className, inset })}
    />
  );
}

export function DropdownMenuSeparator({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Separator>, "style">) {
  return (
    <Separator
      {...rest}
      data-slot="dropdown-menu-separator"
      className={dropdownMenuSeparatorVariants({ className })}
    />
  );
}

export function DropdownMenuShortcut({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<"span">, "style">) {
  return (
    <span
      {...rest}
      data-slot="dropdown-menu-shortcut"
      className={dropdownMenuShortcutVariants({ className })}
    />
  );
}

export function DropdownMenuSubTrigger({
  className,
  inset = false,
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof SubTrigger>, "style"> & {
  inset?: boolean;
}) {
  return (
    <SubTrigger
      {...rest}
      data-slot="dropdown-menu-sub-trigger"
      className={dropdownMenuSubTriggerVariants({ className, inset })}
    >
      {children}
      <ChevronMark />
    </SubTrigger>
  );
}

function CheckMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        d="M20 6 9 17l-5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RadioMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-2 w-2 fill-current"
    >
      <circle cx="12" cy="12" r="6" />
    </svg>
  );
}

function DisclosureCaret() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      data-slot="dropdown-menu-caret"
      className="ml-1 h-3 w-3 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ChevronMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-auto h-4 w-4">
      <path
        d="m9 18 6-6-6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
