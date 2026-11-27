import {
  Content,
  Group,
  Icon,
  Item,
  ItemIndicator,
  ItemText,
  Label,
  Portal,
  Root,
  ScrollDownButton,
  ScrollUpButton,
  Separator,
  Trigger,
  Value,
  Viewport,
} from "@radix-ui/react-select";
import type { ComponentPropsWithoutRef } from "react";
import {
  type SelectPosition,
  type SelectSize,
  selectContentVariants,
  selectItemVariants,
  selectLabelVariants,
  selectScrollButtonVariants,
  selectSeparatorVariants,
  selectTriggerVariants,
  selectViewportVariants,
} from "./types";

/**
 * Chooses one value from a list.
 * The parts match the shadcn select. The trigger uses the input token.
 * The option marks are inline, so the control does not take an icon package.
 */
export function Select(props: ComponentPropsWithoutRef<typeof Root>) {
  return <Root {...props} />;
}

export function SelectGroup(
  props: Omit<ComponentPropsWithoutRef<typeof Group>, "style">,
) {
  return <Group {...props} data-slot="select-group" />;
}

export function SelectValue(
  props: Omit<ComponentPropsWithoutRef<typeof Value>, "style">,
) {
  return <Value {...props} data-slot="select-value" />;
}

export function SelectTrigger({
  className,
  size = "default",
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Trigger>, "style"> & {
  size?: SelectSize;
}) {
  return (
    <Trigger
      {...rest}
      data-slot="select-trigger"
      data-size={size}
      className={selectTriggerVariants({ className, size })}
    >
      {children}
      <Icon asChild>
        <ChevronDownMark />
      </Icon>
    </Trigger>
  );
}

export function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Content>, "style"> & {
  position?: SelectPosition;
}) {
  return (
    <Portal>
      <Content
        {...rest}
        position={position}
        align={align}
        data-slot="select-content"
        className={selectContentVariants({ className, position })}
      >
        <SelectScrollUpButton />
        <Viewport className={selectViewportVariants({ position })}>
          {children}
        </Viewport>
        <SelectScrollDownButton />
      </Content>
    </Portal>
  );
}

export function SelectLabel({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Label>, "style">) {
  return (
    <Label
      {...rest}
      data-slot="select-label"
      className={selectLabelVariants({ className })}
    />
  );
}

export function SelectItem({
  className,
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Item>, "style">) {
  return (
    <Item
      {...rest}
      data-slot="select-item"
      className={selectItemVariants({ className })}
    >
      <span
        data-slot="select-item-indicator"
        className="absolute right-2 flex size-3.5 items-center justify-center"
      >
        <ItemIndicator>
          <CheckMark />
        </ItemIndicator>
      </span>
      <ItemText>{children}</ItemText>
    </Item>
  );
}

export function SelectSeparator({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Separator>, "style">) {
  return (
    <Separator
      {...rest}
      data-slot="select-separator"
      className={selectSeparatorVariants({ className })}
    />
  );
}

export function SelectScrollUpButton({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof ScrollUpButton>, "style">) {
  return (
    <ScrollUpButton
      {...rest}
      data-slot="select-scroll-up-button"
      className={selectScrollButtonVariants({ className })}
    >
      <ChevronUpMark />
    </ScrollUpButton>
  );
}

export function SelectScrollDownButton({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof ScrollDownButton>, "style">) {
  return (
    <ScrollDownButton
      {...rest}
      data-slot="select-scroll-down-button"
      className={selectScrollButtonVariants({ className })}
    >
      <ChevronDownMark />
    </ScrollDownButton>
  );
}

function CheckMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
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

function ChevronDownMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 opacity-50">
      <path
        d="m6 9 6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronUpMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        d="m18 15-6-6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
