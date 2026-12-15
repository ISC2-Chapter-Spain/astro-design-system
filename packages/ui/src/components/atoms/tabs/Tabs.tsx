import { Content, List, Root, Trigger } from "@radix-ui/react-tabs";
import type { ComponentPropsWithoutRef } from "react";
import {
  type TabsVariant,
  tabsContentVariants,
  tabsListVariants,
  tabsTriggerVariants,
} from "./types";

/**
 * Switches between panels in one place.
 * The parts match the shadcn tabs. The list uses the muted token.
 * The selected tab uses the background and foreground tokens by default,
 * or a primary border in the bar variant.
 */
export function Tabs(
  props: Omit<ComponentPropsWithoutRef<typeof Root>, "style">,
) {
  return <Root {...props} data-slot="tabs" />;
}

export function TabsList({
  className,
  variant,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof List>, "style"> & {
  variant?: TabsVariant;
}) {
  return (
    <List
      {...rest}
      data-slot="tabs-list"
      className={tabsListVariants({ className, variant })}
    />
  );
}

export function TabsTrigger({
  className,
  variant,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Trigger>, "style"> & {
  variant?: TabsVariant;
}) {
  return (
    <Trigger
      {...rest}
      data-slot="tabs-trigger"
      className={tabsTriggerVariants({ className, variant })}
    />
  );
}

export function TabsContent({
  className,
  variant,
  ...rest
}: Omit<ComponentPropsWithoutRef<typeof Content>, "style"> & {
  variant?: TabsVariant;
}) {
  return (
    <Content
      {...rest}
      data-slot="tabs-content"
      className={tabsContentVariants({ className, variant })}
    />
  );
}
