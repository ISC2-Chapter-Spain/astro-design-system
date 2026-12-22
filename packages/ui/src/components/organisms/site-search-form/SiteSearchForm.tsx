import { useEffect, useId, useRef, useState } from "react";
import { Button } from "../../atoms/button";
import { SearchField } from "../../molecules/search-field";
import { VisuallyHidden } from "../../particles/visually-hidden";
import {
  type SiteSearchFormProps,
  siteSearchFormIconTriggerVariants,
  siteSearchFormPanelVariants,
  siteSearchFormTriggerVariants,
  siteSearchFormVariants,
} from "./types";

/**
 * Collapsible search: a trigger that opens a panel holding the SearchField molecule.
 * Every string and the search callback come from the caller.
 * The panel is not a modal: no focus trap, no backdrop, no inert background.
 */
export function SiteSearchForm({
  triggerLabel,
  triggerIcon,
  closeLabel,
  label,
  submitLabel,
  placeholder,
  onSearch,
  defaultOpen = false,
  className,
}: SiteSearchFormProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    panelRef.current?.querySelector<HTMLInputElement>("input")?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }
      setOpen(false);
      triggerRef.current?.focus();
    }
    function handleMouseDown(event: MouseEvent) {
      const target = event.target;
      if (target instanceof Node && rootRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div
      ref={rootRef}
      data-slot="site-search-form"
      className={siteSearchFormVariants({ className })}
    >
      <Button
        ref={triggerRef}
        type="button"
        variant="ghost"
        size={triggerIcon ? "icon" : "default"}
        data-slot="site-search-form-trigger"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        className={
          triggerIcon
            ? `${siteSearchFormIconTriggerVariants()} hover:rounded-sm!`
            : `${siteSearchFormTriggerVariants()} h-auto! px-0! py-0! hover:rounded-sm!`
        }
        onClick={() => {
          setOpen((current) => !current);
        }}
      >
        {triggerIcon ? (
          <>
            <VisuallyHidden>{triggerLabel}</VisuallyHidden>
            {triggerIcon}
          </>
        ) : (
          triggerLabel
        )}
      </Button>
      {open ? (
        <div
          ref={panelRef}
          id={panelId}
          data-slot="site-search-form-panel"
          className={siteSearchFormPanelVariants()}
        >
          <SearchField
            regionLabel={label}
            label={label}
            submitLabel={submitLabel}
            placeholder={placeholder}
            onSearch={(query) => {
              onSearch?.(query.trim());
            }}
          />
          <Button
            type="button"
            variant="ghost"
            data-slot="site-search-form-close"
            className={`${siteSearchFormTriggerVariants()} h-auto! px-0! py-0! hover:rounded-sm!`}
            onClick={close}
          >
            {closeLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
