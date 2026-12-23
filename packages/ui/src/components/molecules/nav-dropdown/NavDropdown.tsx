import { useEffect, useId, useRef, useState } from "react";
import { dropdownMenuItemVariants } from "../../atoms/dropdown-menu/types";
import { Link } from "../../atoms/link";
import { externalLinkAttributes } from "../../atoms/link/types";
import {
  type NavDropdownProps,
  navDropdownPanelVariants,
  navDropdownTriggerVariants,
  navDropdownVariants,
} from "./types";

/**
 * A chapter navigation item that opens a disclosure panel of links.
 * The trigger stays the focus owner when the panel opens; the panel is named
 * by the trigger and the trigger exposes `aria-controls` in both states.
 * Escape returns focus to the trigger, an outside press closes without moving
 * focus, and ArrowDown/ArrowUp/Home/End move through the items. Tabbing closes
 * the panel. The trigger and each link come from the caller.
 */
export function NavDropdown({
  label,
  items,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  className,
}: NavDropdownProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = controlledOpen ?? uncontrolledOpen;
  const triggerId = useId();
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function setOpen(next: boolean) {
    if (controlledOpen === undefined) {
      setUncontrolledOpen(next);
    }
    onOpenChange?.(next);
  }

  useEffect(() => {
    if (!open) {
      return;
    }
    function handleOutside(event: PointerEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    }
    document.addEventListener("pointerdown", handleOutside);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
    };
  });

  function itemLinks(): HTMLElement[] {
    const panel = panelRef.current;
    if (!panel) {
      return [];
    }
    return [...panel.querySelectorAll<HTMLElement>('[role="menuitem"]')];
  }

  function focusItem(index: number) {
    const links = itemLinks();
    if (links.length === 0) {
      return;
    }
    const wrapped = (index + links.length) % links.length;
    links[wrapped]?.focus();
  }

  function escapeToTrigger() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handlePanelKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const { key } = event;
    if (key === "Escape") {
      event.preventDefault();
      escapeToTrigger();
      return;
    }
    if (key === "Tab") {
      setOpen(false);
      return;
    }
    const active = document.activeElement;
    const links = itemLinks();
    const current = links.indexOf(active as HTMLElement);
    if (key === "ArrowDown") {
      event.preventDefault();
      focusItem(current < 0 ? 0 : current + 1);
    } else if (key === "ArrowUp") {
      event.preventDefault();
      focusItem(current < 0 ? links.length - 1 : current - 1);
    } else if (key === "Home") {
      event.preventDefault();
      focusItem(0);
    } else if (key === "End") {
      event.preventDefault();
      focusItem(links.length - 1);
    }
  }

  function handleTriggerKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const { key } = event;
    if (key === "Enter" || key === " ") {
      event.preventDefault();
      setOpen(!open);
    } else if (key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  }

  return (
    <div
      data-slot="nav-dropdown"
      className={navDropdownVariants({ className })}
      ref={rootRef}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        data-slot="nav-dropdown-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={panelId}
        className={navDropdownTriggerVariants()}
        onClick={() => {
          setOpen(!open);
        }}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="w-full">{label}</span>
        <Caret open={open} />
      </button>
      {open ? (
        <div
          ref={panelRef}
          id={panelId}
          role="menu"
          aria-labelledby={triggerId}
          data-slot="nav-dropdown-panel"
          data-variant="flat"
          className={navDropdownPanelVariants()}
          onKeyDown={handlePanelKeyDown}
        >
          {items.map((item, index) => (
            <Link
              key={`${item.href}-${index}`}
              role="menuitem"
              href={item.href}
              underline={false}
              className={dropdownMenuItemVariants({
                className: "flex! text-inherit!",
              })}
              {...externalLinkAttributes(item.external)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Decorative chevron. The path points down in the closed state; the open state
 * flips it. It is hidden from assistive tech and never takes pointer events.
 */
function Caret({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      data-slot="nav-dropdown-caret"
      data-state={open ? "open" : "closed"}
      className={`pointer-events-none ml-2 size-4 shrink-0 transition-transform${
        open ? " rotate-180" : ""
      }`}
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
