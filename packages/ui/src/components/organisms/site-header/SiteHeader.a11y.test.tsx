import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { SiteHeader } from "./SiteHeader";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Site header did not render.");
  }
  return element as HTMLElement;
}

const chapter = {
  homeHref: "/",
  wordmark: "ISC2 Chapter Spain",
  skipLabel: "Saltar al contenido",
  skipHref: "#contenido",
  navLabel: "Principal",
  items: [
    { label: "Inicio", href: "/" },
    {
      label: "Eventos",
      items: [
        { label: "Próximos", href: "/eventos" },
        { label: "Archivo", href: "/eventos/archivo" },
      ],
    },
  ],
  searchLabel: "Buscar",
  searchSubmitLabel: "Buscar",
  searchPlaceholder: "Certificaciones",
  menuLabel: "Menú",
  menuTitle: "Capítulo",
};

test("a named header can receive focus and has no axe violations", async () => {
  const header = mount(<SiteHeader {...chapter} />);
  expect(header.tagName).toBe("HEADER");
  expect(header.getAttribute("data-slot")).toBe("site-header");
  const skip = header.querySelector('a[href="#contenido"]');
  expect(skip?.textContent).toBe("Saltar al contenido");
  const nav = header.querySelector("nav");
  expect(nav?.getAttribute("aria-label")).toBe("Principal");
  expect(
    header.querySelector("search, [data-slot='search-field']"),
  ).toBeTruthy();
  (skip as HTMLElement | null)?.focus();
  expect(document.activeElement).toBe(skip);
  await expectNoA11yViolations(header.outerHTML);
});

test("a menu button with no accessible name is reported", async () => {
  mount(<SiteHeader {...chapter} menuLabel="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("opening the menu moves focus into a named dialog and escape closes it", async () => {
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T) {
    if (child.parentNode !== this) {
      return child;
    }
    return removeChild.call(this, child) as T;
  };
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<SiteHeader {...chapter} />);
  });
  const trigger = [...host.querySelectorAll("button")].find((button) =>
    button.textContent?.includes("Menú"),
  );
  if (!trigger) {
    throw new Error("Site header did not render a menu button.");
  }
  flushSync(() => {
    trigger.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  const dialog = document.querySelector("[role='dialog']");
  expect(dialog?.textContent).toContain("Capítulo");
  expect(dialog?.textContent).toContain("Inicio");
  expect(dialog?.textContent).toContain("Próximos");
  expect(dialog?.textContent).toContain("Archivo");
  expect(dialog?.textContent).toContain("Buscar");
  expect(dialog?.className).toContain("left-0");
  expect(dialog?.contains(document.activeElement)).toBe(true);
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='dialog']")).toBeNull();
  flushSync(() => {
    trigger.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  const reopened = document.querySelector("[role='dialog']");
  const outside = document.createElement("button");
  outside.textContent = "Outside";
  document.body.append(outside);
  outside.focus();
  expect(reopened?.contains(document.activeElement)).toBe(true);
  await expectNoA11yViolations(reopened?.outerHTML ?? "");
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='dialog']")).toBeNull();
  Node.prototype.removeChild = removeChild;
  root.unmount();
});
