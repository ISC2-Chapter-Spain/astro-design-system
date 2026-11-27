import {
  Content,
  Indicator,
  Item,
  Link,
  List,
  Root,
  Trigger,
  Viewport,
} from "@radix-ui/react-navigation-menu";
import type { ComponentPropsWithoutRef } from "react";
import {
  navigationMenuContentVariants,
  navigationMenuIndicatorVariants,
  navigationMenuListVariants,
  navigationMenuTriggerStyle,
  navigationMenuVariants,
  navigationMenuViewportVariants,
} from "./types";

/**
 * A row of links, some of which open a panel.
 * The parts match the shadcn navigation menu. The panel uses the popover token.
 * The trigger mark is inline, so the menu does not take an icon package.
 */
export function NavigationMenu({
  className,
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Root>, "style">) {
  return (
    <Root
      {...rest}
      data-slot="navigation-menu"
      className={navigationMenuVariants({ className })}
    >
      {children}
      <NavigationMenuViewport />
    </Root>
  );
}

export function NavigationMenuList({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof List>, "style">) {
  return (
    <List
      {...rest}
      data-slot="navigation-menu-list"
      className={navigationMenuListVariants({ className })}
    />
  );
}

export function NavigationMenuItem(
  props: Omit<ComponentPropsWithoutRef<typeof Item>, "style">,
) {
  return <Item {...props} data-slot="navigation-menu-item" />;
}

function ChevronMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="relative ml-1 h-3 w-3 transition-transform group-data-[state=open]:rotate-180"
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

export function NavigationMenuTrigger({
  className,
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Trigger>, "style">) {
  return (
    <Trigger
      {...rest}
      data-slot="navigation-menu-trigger"
      className={navigationMenuTriggerStyle(className)}
    >
      {children} <ChevronMark />
    </Trigger>
  );
}

export function NavigationMenuContent({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Content>, "style">) {
  return (
    <Content
      {...rest}
      data-slot="navigation-menu-content"
      className={navigationMenuContentVariants({ className })}
    />
  );
}

export function NavigationMenuLink({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Link>, "style">) {
  return (
    <Link {...rest} data-slot="navigation-menu-link" className={className} />
  );
}

export function NavigationMenuViewport({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Viewport>, "style">) {
  return (
    <div className="absolute left-0 top-full flex justify-center">
      <Viewport
        {...rest}
        data-slot="navigation-menu-viewport"
        className={navigationMenuViewportVariants({ className })}
      />
    </div>
  );
}

export function NavigationMenuIndicator({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Indicator>, "style">) {
  return (
    <Indicator
      {...rest}
      data-slot="navigation-menu-indicator"
      className={navigationMenuIndicatorVariants({ className })}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
    </Indicator>
  );
}
