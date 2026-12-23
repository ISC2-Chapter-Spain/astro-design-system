import { useEffect, useRef, useState } from "react";
import { SearchGuidance } from "../../molecules/search-guidance";
import { SiteSearchForm } from "../../molecules/site-search-form";
import {
  type SiteSearchProps,
  siteSearchFormRowClass,
  siteSearchVariants,
} from "./types";

/**
 * The header search panel. It composes the `SiteSearchForm` row and the
 * existing `SearchGuidance` columns, which stay visible for empty and
 * non-empty queries. The panel spans the header width, sits below the header
 * box with absolute positioning so the header height never grows, and is
 * `display: none` while closed. It renders no close button: an outside press,
 * Escape, or a change of `routeKey` closes it. Opening focuses the search
 * input and closing returns focus to the trigger element.
 */
export function SiteSearch({
  open: controlledOpen,
  onOpenChange,
  routeKey,
  triggerRef,
  placeholder,
  initialQuery,
  submitLabel,
  clearLabel,
  action,
  onSubmit,
  guidanceItems,
  className,
}: SiteSearchProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const previousRouteKeyRef = useRef(routeKey);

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
    if (open) {
      const input =
        panelRef.current?.querySelector<HTMLInputElement>('input[name="q"]');
      input?.focus();
    } else if (wasOpenRef.current) {
      triggerRef?.current?.focus();
    }
    wasOpenRef.current = open;
  }, [open, triggerRef]);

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
    function handlePointerDown(event: Event) {
      const target = event.target as Node;
      if (
        panelRef.current?.contains(target) ||
        triggerRef?.current?.contains(target)
      ) {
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

  return (
    <div
      ref={panelRef}
      id="site-search"
      data-slot="site-search"
      hidden={!open}
      className={siteSearchVariants({ open, className })}
    >
      <div className={siteSearchFormRowClass}>
        <SiteSearchForm
          defaultValue={initialQuery}
          placeholder={placeholder}
          submitLabel={submitLabel}
          clearLabel={clearLabel}
          action={action}
          onSubmit={onSubmit}
        />
      </div>
      <SearchGuidance {...guidanceItems} />
    </div>
  );
}
