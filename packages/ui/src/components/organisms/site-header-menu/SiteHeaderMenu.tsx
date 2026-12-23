import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { SiteHeaderImageCta } from "../../molecules/site-header-image-cta";
import { SiteHeaderMenuInfo } from "../../molecules/site-header-menu-info";
import {
  type SiteHeaderMenuProps,
  siteHeaderMenuCtaClass,
  siteHeaderMenuMaxColumns,
  siteHeaderMenuVariants,
} from "./types";

function resolveColumnCount(
  columns: number | undefined,
  childCount: number,
): number {
  const requested = columns ?? childCount;
  const safeBase = Number.isFinite(requested)
    ? Math.trunc(requested)
    : childCount;
  return Math.min(siteHeaderMenuMaxColumns, Math.max(1, safeBase));
}

function isElementOfType(
  child: ReactNode,
  type: unknown,
): child is ReactElement {
  return isValidElement(child) && child.type === type;
}

function flattenMenuBlocks(children: ReactNode): ReactElement[] {
  const blocks: ReactElement[] = [];
  for (const child of Children.toArray(children)) {
    if (!isValidElement(child)) {
      continue;
    }
    if (child.type === Fragment) {
      const nested = flattenMenuBlocks(
        (child.props as { children?: ReactNode }).children,
      );
      for (const [index, nestedChild] of nested.entries()) {
        blocks.push(
          cloneElement(nestedChild, {
            key: `${String(child.key ?? blocks.length)}-${String(nestedChild.key ?? index)}`,
          }),
        );
      }
      continue;
    }
    blocks.push(child);
  }
  return blocks;
}

/**
 * The header menu panel. It renders the passed menu blocks in a responsive
 * grid sized by the column count, keeps the optional info block first and the
 * optional image CTA last and aligned to the end, and overlays the page below
 * the header. Closed, it is `display: none` with no animation. It owns no
 * trigger and no ARIA association with one; an outside press, Escape, or a
 * change of `routeKey` closes it.
 */
export function SiteHeaderMenu({
  children,
  columns,
  open: controlledOpen,
  onOpenChange,
  routeKey,
  label,
  className,
}: SiteHeaderMenuProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const panelRef = useRef<HTMLElement>(null);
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
      if (panelRef.current?.contains(target)) {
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

  const ordered = flattenMenuBlocks(children);
  const infoBlocks = ordered.filter((child) =>
    isElementOfType(child, SiteHeaderMenuInfo),
  );
  const ctaBlocks = ordered.filter((child) =>
    isElementOfType(child, SiteHeaderImageCta),
  );
  const middleBlocks = ordered.filter(
    (child) =>
      !isElementOfType(child, SiteHeaderMenuInfo) &&
      !isElementOfType(child, SiteHeaderImageCta),
  );
  const columnCount = resolveColumnCount(columns, ordered.length);

  return (
    <section
      ref={panelRef}
      data-slot="site-header-menu"
      aria-label={label}
      hidden={!open}
      className={siteHeaderMenuVariants({ open, className })}
      style={{ gridTemplateColumns: `repeat(${columnCount}, 1fr)` }}
    >
      {infoBlocks}
      {middleBlocks}
      {ctaBlocks.map((child, index) => (
        <div
          key={child.key ?? `site-header-menu-cta-${index}`}
          data-slot="site-header-menu-cta"
          className={siteHeaderMenuCtaClass}
          style={{ gridColumn: columnCount }}
        >
          {child}
        </div>
      ))}
    </section>
  );
}
