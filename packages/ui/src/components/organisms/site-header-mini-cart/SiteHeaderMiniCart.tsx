import { useEffect, useRef, useState } from "react";
import { Button } from "../../atoms/button";
import { Image } from "../../atoms/image";
import { Link } from "../../atoms/link";
import { TrashIcon } from "../../atoms/trash-icon";
import {
  type SiteHeaderMiniCartProps,
  siteHeaderMiniCartBadgeClass,
  siteHeaderMiniCartBodyClass,
  siteHeaderMiniCartClass,
  siteHeaderMiniCartFooterClass,
  siteHeaderMiniCartHeaderClass,
  siteHeaderMiniCartListClass,
  siteHeaderMiniCartMaxBadgeCount,
  siteHeaderMiniCartSheetClass,
  siteHeaderMiniCartTriggerClass,
  siteHeaderMiniCartVariants,
} from "./types";

function CartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="size-5 shrink-0"
    >
      <path
        d="M20 35h10l8 30h35l10-22H34"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="78" r="5" stroke="currentColor" strokeWidth="4" />
      <circle cx="66" cy="78" r="5" stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="size-5 shrink-0"
    >
      <path
        d="M5 5l10 10M15 5 5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function formatBadgeCount(count: number): string | null {
  if (count <= 0) {
    return null;
  }
  if (count > siteHeaderMiniCartMaxBadgeCount) {
    return `${siteHeaderMiniCartMaxBadgeCount}+`;
  }
  return String(count);
}

export function SiteHeaderMiniCart({
  count,
  items,
  subtotal,
  taxes,
  total,
  onRemoveItem,
  checkout,
  open: controlledOpen,
  onOpenChange,
  routeKey,
  className,
}: SiteHeaderMiniCartProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousRouteKeyRef = useRef(routeKey);
  const wasOpenRef = useRef(open);
  const badgeText = formatBadgeCount(count);

  function setOpen(next: boolean) {
    if (next === open) {
      return;
    }
    if (controlledOpen === undefined) {
      setUncontrolledOpen(next);
    }
    onOpenChange?.(next);
  }

  useEffect(() => {
    if (previousRouteKeyRef.current === routeKey) {
      return;
    }
    previousRouteKeyRef.current = routeKey;
    setOpen(false);
  });

  useEffect(() => {
    if (!open) {
      return;
    }
    function handlePointerDown(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Node && rootRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }
      event.preventDefault();
      setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  });

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      panelRef.current
        ?.querySelector<HTMLElement>(
          '[data-slot="site-header-mini-cart-close"]',
        )
        ?.focus();
    } else if (!open && wasOpenRef.current) {
      rootRef.current
        ?.querySelector<HTMLElement>(
          '[data-slot="site-header-mini-cart-trigger"]',
        )
        ?.focus();
    }
    wasOpenRef.current = open;
  }, [open]);

  return (
    <div
      ref={rootRef}
      data-slot="site-header-mini-cart"
      className={siteHeaderMiniCartClass.join(" ")}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={badgeText ? `cart ${badgeText}` : "cart"}
        aria-expanded={open}
        data-slot="site-header-mini-cart-trigger"
        className={siteHeaderMiniCartTriggerClass.join(" ")}
        onClick={() => {
          setOpen(!open);
        }}
      >
        <CartIcon />
        {badgeText ? (
          <span
            aria-hidden="true"
            data-slot="site-header-mini-cart-badge"
            className={siteHeaderMiniCartBadgeClass.join(" ")}
          >
            {badgeText}
          </span>
        ) : null}
      </Button>
      <div
        ref={panelRef}
        role="dialog"
        aria-label="Mini cart"
        aria-modal="true"
        data-slot="site-header-mini-cart-panel"
        hidden={!open}
        className={siteHeaderMiniCartVariants({ open, className })}
      >
        <section
          data-slot="site-header-mini-cart-sheet"
          className={siteHeaderMiniCartSheetClass.join(" ")}
        >
          <header className={siteHeaderMiniCartHeaderClass.join(" ")}>
            <h4 className="headline-s">Your Minicart</h4>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Close"
              title="Close"
              data-slot="site-header-mini-cart-close"
              className="h-8! w-8! rounded-full! p-0! text-muted-foreground hover:rounded-full! hover:bg-muted focus-visible:ring-primary!"
              onClick={() => {
                setOpen(false);
              }}
            >
              <CloseIcon />
            </Button>
          </header>
          <section
            data-slot="site-header-mini-cart-body"
            className={siteHeaderMiniCartBodyClass.join(" ")}
          >
            <ul
              data-slot="site-header-mini-cart-items"
              className={siteHeaderMiniCartListClass.join(" ")}
            >
              {items.map((item) => (
                <li
                  key={item.id}
                  data-slot="site-header-mini-cart-item"
                  className="flex items-start gap-3 py-4"
                >
                  <Link
                    href={item.href}
                    variant="foreground"
                    underline={false}
                    data-slot="site-header-mini-cart-item-link"
                    className="flex min-w-0 flex-1 items-center gap-3"
                  >
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      className="size-16 shrink-0 rounded object-cover"
                    />
                    <span className="flex min-w-0 flex-col">
                      <span
                        data-slot="site-header-mini-cart-item-name"
                        className="text-sm font-medium"
                      >
                        {item.name}
                      </span>
                      <span
                        data-slot="site-header-mini-cart-item-price"
                        className="text-sm text-muted-foreground"
                      >
                        {item.price}
                      </span>
                    </span>
                  </Link>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Delete product"
                    data-slot="site-header-mini-cart-remove"
                    className="h-8! w-8! shrink-0 rounded-full! p-0! text-muted-foreground hover:rounded-full! hover:bg-muted focus-visible:ring-primary!"
                    onClick={() => {
                      onRemoveItem?.(item.id);
                    }}
                  >
                    <TrashIcon className="size-5 shrink-0" />
                  </Button>
                </li>
              ))}
            </ul>
            <footer
              data-slot="site-header-mini-cart-footer"
              className={siteHeaderMiniCartFooterClass.join(" ")}
            >
              <div className="flex items-center justify-between text-sm">
                <span>Subtotal</span>
                <span data-slot="site-header-mini-cart-subtotal">
                  {subtotal}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Taxes</span>
                <span data-slot="site-header-mini-cart-taxes">{taxes}</span>
              </div>
              <div className="flex items-center justify-between text-base font-medium">
                <span>Total</span>
                <span data-slot="site-header-mini-cart-total">{total}</span>
              </div>
              {checkout?.href !== undefined ? (
                <Button asChild size="lg" className="w-full">
                  <Link
                    href={checkout.href}
                    variant="foreground"
                    underline={false}
                    data-slot="site-header-mini-cart-checkout"
                    className="w-full text-primary-foreground! hover:text-primary-foreground!"
                    onClick={checkout.onCheckout}
                  >
                    Go to Cart & Checkout
                  </Link>
                </Button>
              ) : (
                <Button
                  type="button"
                  size="lg"
                  className="w-full"
                  data-slot="site-header-mini-cart-checkout"
                  onClick={checkout?.onCheckout}
                >
                  Go to Cart & Checkout
                </Button>
              )}
              <p
                data-slot="site-header-mini-cart-note"
                className="text-xs text-muted-foreground"
              >
                Taxes will be calculated as part of checkout.
              </p>
            </footer>
          </section>
        </section>
      </div>
    </div>
  );
}
