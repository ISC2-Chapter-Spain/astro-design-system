import { Content, List, Root, Trigger } from "@radix-ui/react-tabs";
import type { ComponentPropsWithoutRef } from "react";
import {
  tabsContentVariants,
  tabsListVariants,
  tabsTriggerVariants,
} from "./types";

/**
 * Switches between panels in one place.
 * The parts match the shadcn tabs. The list uses the muted token.
 * The selected tab uses the background and foreground tokens.
 */
export function Tabs(
  props: Omit<ComponentPropsWithoutRef<typeof Root>, "style">,
) {
  return <Root {...props} data-slot="tabs" />;
}

export function TabsList({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof List>, "style">) {
  return (
    <List
      {...rest}
      data-slot="tabs-list"
      className={tabsListVariants({ className })}
    />
  );
}

export function TabsTrigger({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Trigger>, "style">) {
  return (
    <Trigger
      {...rest}
      data-slot="tabs-trigger"
      className={tabsTriggerVariants({ className })}
    />
  );
}

export function TabsContent({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Content>, "style">) {
  return (
    <Content
      {...rest}
      data-slot="tabs-content"
      className={tabsContentVariants({ className })}
    />
  );
}
