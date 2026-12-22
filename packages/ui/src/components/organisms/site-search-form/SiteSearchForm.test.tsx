// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteSearchForm } from "./SiteSearchForm";

test("renders both controls through Button and ships no raw button", () => {
  const html = renderToStaticMarkup(<SiteSearchForm {...copy} />);
  const trigger =
    html.match(
      /<button(?=[^>]*data-slot="site-search-form-trigger")[^>]*>/,
    )?.[0] ?? "";
  expect(trigger).toContain('type="button"');
  for (const entry of [
    "hover:rounded-full",
    "hover:rounded-sm!",
    "h-auto!",
    "px-0!",
    "py-0!",
    "rounded-sm",
    "text-foreground",
    "focus-visible:ring-ring",
  ]) {
    expect(trigger).toContain(entry);
  }
  const iconHtml = renderToStaticMarkup(
    <SiteSearchForm
      {...copy}
      triggerIcon={<svg data-slot="test-trigger-icon" aria-hidden="true" />}
    />,
  );
  const iconTrigger =
    iconHtml.match(
      /<button(?=[^>]*data-slot="site-search-form-trigger")[^>]*>/,
    )?.[0] ?? "";
  for (const entry of ["hover:rounded-sm!", "size-9", "hover:bg-accent"]) {
    expect(iconTrigger).toContain(entry);
  }
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(
    path.join(directory, "SiteSearchForm.tsx"),
    "utf8",
  );
  expect(source).not.toContain("<button");
  expect(source).not.toContain("<a");
  expect(source).not.toContain("<img");
  expect(source).toContain('from "../../atoms/button"');
});

const copy = {
  triggerLabel: "Buscar",
  closeLabel: "Cerrar",
  label: "Buscar en el capítulo",
  submitLabel: "Buscar",
  placeholder: "Eventos, páginas…",
};

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return host;
}

test("closed renders only the trigger with no panel", () => {
  const html = renderToStaticMarkup(<SiteSearchForm {...copy} />);
  expect(html.match(/<button/g)?.length).toBe(1);
  expect(html).toContain('data-slot="site-search-form-trigger"');
  expect(html).toContain('aria-expanded="false"');
  expect(html).not.toContain("aria-controls");
  expect(html).not.toContain('data-slot="site-search-form-panel"');
  expect(html).not.toContain('data-slot="search-field"');
  expect(html).toContain(">Buscar<");
});

test("an icon trigger keeps its label as the accessible name", () => {
  const html = renderToStaticMarkup(
    <SiteSearchForm
      {...copy}
      triggerLabel="Abrir búsqueda"
      triggerIcon={<svg data-slot="test-trigger-icon" aria-hidden="true" />}
    />,
  );
  const trigger = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(trigger).toContain("size-9");
  expect(trigger).toContain("justify-center");
  expect(html).toContain('<span class="sr-only">Abrir búsqueda</span>');
  expect(html).toContain('data-slot="test-trigger-icon"');
  expect(html).not.toContain(">Abrir búsqueda</button>");
  expect(html).not.toContain('aria-label="Abrir búsqueda"');
});

test("the trigger opens the panel with the search field and its close control", () => {
  const host = mount(<SiteSearchForm {...copy} />);
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-search-form-trigger"]',
  );
  if (!trigger) {
    throw new Error("Trigger did not render.");
  }
  flushSync(() => {
    trigger.click();
  });
  const panel = host.querySelector<HTMLElement>(
    '[data-slot="site-search-form-panel"]',
  );
  if (!panel) {
    throw new Error("Panel did not open.");
  }
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(trigger.getAttribute("aria-controls")).toBe(panel.id);
  expect(panel.querySelector('[data-slot="search-field"]')).not.toBeNull();
  expect(
    panel.querySelector('[data-slot="site-search-form-close"]')?.textContent,
  ).toBe("Cerrar");
  const region = panel.querySelector("search");
  expect(region?.getAttribute("aria-label")).toBe("Buscar en el capítulo");
});

test("opening moves focus into the input and Escape closes back to the trigger", () => {
  const host = mount(<SiteSearchForm {...copy} />);
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-search-form-trigger"]',
  );
  if (!trigger) {
    throw new Error("Trigger did not render.");
  }
  flushSync(() => {
    trigger.click();
  });
  expect(document.activeElement?.tagName).toBe("INPUT");
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(host.querySelector('[data-slot="site-search-form-panel"]')).toBeNull();
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(trigger);
});

test("the close control closes the panel and returns focus to the trigger", () => {
  const host = mount(<SiteSearchForm {...copy} defaultOpen />);
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-search-form-trigger"]',
  );
  const close = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-search-form-close"]',
  );
  if (!trigger || !close) {
    throw new Error("Trigger or close control did not render.");
  }
  flushSync(() => {
    close.click();
  });
  expect(host.querySelector('[data-slot="site-search-form-panel"]')).toBeNull();
  expect(document.activeElement).toBe(trigger);
});

test("a click outside closes the panel without moving focus", () => {
  document.body.innerHTML = '<button id="outside">Outside</button>';
  const outside = document.getElementById("outside");
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<SiteSearchForm {...copy} defaultOpen />);
  });
  if (!outside) {
    throw new Error("Outside control did not render.");
  }
  outside.focus();
  expect(document.activeElement).toBe(outside);
  flushSync(() => {
    outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
  });
  expect(host.querySelector('[data-slot="site-search-form-panel"]')).toBeNull();
  expect(document.activeElement).toBe(outside);
});

test("submit reports the trimmed query once and keeps the panel open", () => {
  const queries: string[] = [];
  const host = mount(
    <SiteSearchForm
      {...copy}
      defaultOpen
      onSearch={(query) => {
        queries.push(query);
      }}
    />,
  );
  const input = host.querySelector<HTMLInputElement>('input[type="search"]');
  const form = host.querySelector<HTMLFormElement>("form");
  if (!input || !form) {
    throw new Error("Search input or form did not render.");
  }
  const setValue = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;
  flushSync(() => {
    setValue?.call(input, "  capítulo  ");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  let defaultPrevented: boolean | null = null;
  document.addEventListener("submit", (event) => {
    defaultPrevented = event.defaultPrevented;
  });
  flushSync(() => {
    form.requestSubmit();
  });
  expect(queries).toEqual(["capítulo"]);
  expect(defaultPrevented).toBe(true);
  expect(
    host.querySelector('[data-slot="site-search-form-panel"]'),
  ).not.toBeNull();
});

test("site search form source does not ship a raw colour or product copy", () => {
  const root = path.resolve(import.meta.dirname);
  const source = ["SiteSearchForm.tsx", "types.ts"]
    .map((file) => readFileSync(path.join(root, file), "utf8"))
    .join("\n");
  expect(source).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
  expect(source).not.toMatch(/primitive\.|semantic\./);
  for (const value of Object.values(copy)) {
    expect(source).not.toContain(value);
  }
});
