import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { dropdownMenuItemVariants } from "../../atoms/dropdown-menu/types";
import { Link } from "../../atoms/link";
import { externalLinkAttributes } from "../../atoms/link/types";
import { SiteHeaderMenu } from "../site-header-menu";
import {
  type NavDropdownProps,
  navDropdownMegaPanelVariants,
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
 *
 * With `title` and `columns` the panel is the grouped `SiteHeaderMenu` instead:
 * a labelled region with headings and plain links, not a menu widget. Tab walks
 * the links in DOM order and Escape closes and returns focus to the trigger;
 * the arrow keys and Home/End are left to the browser because there is no
 * roving focus in the grouped panel. `panelContainer` renders that grouped
 * panel into another element, outside this component's subtree; a press inside
 * the panel still counts as inside the disclosure.
 */
export function NavDropdown(props: NavDropdownProps) {
  const {
    label,
    open: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    className,
  } = props;
  const grouped = props.columns !== undefined;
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
      if (
        rootRef.current?.contains(target) ||
        panelRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    }
    document.addEventListener("pointerdown", handleOutside);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
    };
  });

  useEffect(() => {
    if (!open || !grouped) {
      return;
    }
    function handleMegaKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      } else if (event.key === "Tab") {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", handleMegaKeyDown);
    return () => {
      document.removeEventListener("keydown", handleMegaKeyDown);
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

  let groupedPanel: ReactNode = null;
  if (open && props.columns !== undefined) {
    const panel = (
      <section
        ref={panelRef}
        id={panelId}
        aria-labelledby={triggerId}
        data-slot="nav-dropdown-panel"
        data-variant="mega"
        className={navDropdownMegaPanelVariants({
          anchored: props.panelContainer == null,
        })}
      >
        <SiteHeaderMenu title={props.title} columns={props.columns} />
      </section>
    );
    groupedPanel =
      props.panelContainer == null
        ? panel
        : createPortal(panel, props.panelContainer);
  }

  return (
    <div
      data-slot="nav-dropdown"
      className={navDropdownVariants({ className, grouped })}
      ref={rootRef}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        data-slot="nav-dropdown-trigger"
        aria-haspopup={grouped ? undefined : "menu"}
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
      {groupedPanel}
      {open && props.items !== undefined ? (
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
          {props.items.map((item, index) => (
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
