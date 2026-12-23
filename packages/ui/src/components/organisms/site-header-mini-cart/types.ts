export type SiteHeaderMiniCartImage = {
  src: string;
  alt: string;
};

export type SiteHeaderMiniCartItem = {
  id: string;
  href: string;
  name: string;
  price: string;
  image: SiteHeaderMiniCartImage;
};

export type SiteHeaderMiniCartCheckout =
  | { href: string; onCheckout?: () => void }
  | { href?: undefined; onCheckout: () => void };

export type SiteHeaderMiniCartProps = {
  count: number;
  items: readonly SiteHeaderMiniCartItem[];
  subtotal: string;
  taxes: string;
  total: string;
  onRemoveItem: (id: string) => void;
  checkout: SiteHeaderMiniCartCheckout;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  routeKey?: string;
  className?: string;
};

export const siteHeaderMiniCartMaxBadgeCount = 99;

export const siteHeaderMiniCartClass = [
  "relative",
  "inline-flex",
  "items-center",
] as const;

export const siteHeaderMiniCartTriggerClass = [
  "relative",
  "m-0!",
  "h-auto!",
  "w-auto!",
  "justify-evenly",
  "gap-0",
  "rounded-none!",
  "px-2",
  "py-2",
  "text-xs",
  "text-inherit",
  "hover:rounded-full!",
  "hover:bg-transparent",
  "focus-visible:ring-primary!",
  "disabled:cursor-progress",
  "disabled:opacity-35",
] as const;

export const siteHeaderMiniCartBadgeClass = [
  "absolute",
  "top-5",
  "right-1.5",
  "rounded-full",
  "bg-muted-foreground",
  "px-1",
  "text-xs",
  "leading-tight",
  "text-background",
] as const;

export const siteHeaderMiniCartPanelClasses = [
  "fixed",
  "inset-0",
  "z-modal-overlay",
  "mx-auto",
  "flex",
  "max-w-8xl",
  "justify-end",
  "opacity-100",
  "transition-opacity",
  "duration-500",
] as const;

export const siteHeaderMiniCartSheetClass = [
  "absolute",
  "top-0",
  "right-0",
  "bottom-0",
  "flex",
  "h-dynamic-screen",
  "w-[calc(100dvw-2.5rem)]",
  "flex-col",
  "border-r",
  "border-border",
  "bg-muted",
  "transition-all",
  "duration-500",
  "sm:w-547",
] as const;

export const siteHeaderMiniCartHeaderClass = [
  "flex",
  "w-full",
  "items-center",
  "justify-between",
  "bg-background",
  "py-8",
  "pr-3",
  "pl-4",
  "sm:px-4",
] as const;

export const siteHeaderMiniCartListClass = [
  "slider-scrollbar",
  "flex",
  "min-h-0",
  "flex-1",
  "flex-col",
  "divide-y",
  "divide-border",
  "overflow-y-auto",
  "px-4",
] as const;

export const siteHeaderMiniCartBodyClass = [
  "flex",
  "flex-1",
  "flex-col",
  "overflow-hidden",
  "bg-background",
] as const;

export const siteHeaderMiniCartFooterClass = [
  "flex",
  "w-full",
  "flex-col",
  "justify-center",
  "gap-3",
  "bg-background",
  "px-4",
  "py-5",
  "shadow-mini-cart-footer",
] as const;

export type SiteHeaderMiniCartVariantsInput = {
  open?: boolean;
  className?: string;
};

export function siteHeaderMiniCartVariants({
  open = false,
  className,
}: SiteHeaderMiniCartVariantsInput = {}): string {
  return [
    ...siteHeaderMiniCartPanelClasses,
    open ? "block" : "hidden",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
