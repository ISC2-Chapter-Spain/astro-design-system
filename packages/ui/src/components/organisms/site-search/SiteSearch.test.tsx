// @vitest-environment jsdom
import { createRef, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import type { SearchGuidanceProps } from "../../molecules/search-guidance/types";
import { SiteSearch } from "./SiteSearch";

const guidance: SearchGuidanceProps = {
  tipsLabel: "Try The Following",
  tips: ["Check your spelling and try again."],
  recommendedLabel: "ISC2 Recommends",
  recommended: [{ label: "ISC2 Certifications", href: "/certifications" }],
  quickLabel: "Quick Access",
  quickLinks: [{ label: "My Courses", href: "/courses" }],
};

function mount(node: React.ReactNode) {
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return {
    host,
    rerender(next: React.ReactNode) {
      flushSync(() => {
        root.render(next);
      });
    },
  };
}

function renderMarkup(node: React.ReactNode): HTMLElement {
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(node);
  return host;
}

function getPanel(host: HTMLElement): HTMLDivElement {
  const panel = host.querySelector<HTMLDivElement>('[data-slot="site-search"]');
  if (!panel) {
    throw new Error("The search panel did not render.");
  }
  return panel;
}

function getInput(host: HTMLElement): HTMLInputElement {
  const input = host.querySelector<HTMLInputElement>('input[name="q"]');
  if (!input) {
    throw new Error("The search input did not render.");
  }
  return input;
}

function typeIn(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;
  if (!setter) {
    throw new Error("The native input value setter is unavailable.");
  }
  setter.call(input, value);
  flushSync(() => {
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function submitForm(form: HTMLFormElement): Event {
  const event = new Event("submit", { bubbles: true, cancelable: true });
  flushSync(() => {
    form.dispatchEvent(event);
  });
  return event;
}

test("the closed panel is display none, overlays below the header, and renders no close button", () => {
  const closedHost = renderMarkup(<SiteSearch guidanceItems={guidance} />);
  const closedPanel = getPanel(closedHost);
  expect(closedPanel.id).toBe("site-search");
  expect(closedPanel.hidden).toBe(true);
  for (const entry of [
    "hidden",
    "absolute",
    "inset-x-0",
    "top-full",
    "z-40",
    "w-full",
  ]) {
    expect(closedPanel.classList.contains(entry)).toBe(true);
  }
  expect(
    closedHost.querySelector('[data-slot="site-search-close"]'),
  ).toBeNull();

  const openHost = renderMarkup(
    <SiteSearch open initialQuery="ISC2" guidanceItems={guidance} />,
  );
  const openPanel = getPanel(openHost);
  expect(openPanel.hidden).toBe(false);
  expect(openPanel.classList.contains("hidden")).toBe(false);
  for (const button of openPanel.querySelectorAll("button")) {
    expect(button.getAttribute("data-slot")).not.toBe("site-search-close");
    expect(button.getAttribute("aria-label") ?? "").not.toMatch(/close/i);
  }
});

test("forwards form and guidance props and keeps guidance for empty and non-empty queries", () => {
  const emptyHost = renderMarkup(<SiteSearch open guidanceItems={guidance} />);
  expect(
    emptyHost.querySelector('[data-slot="search-guidance"]'),
  ).not.toBeNull();
  expect(emptyHost.textContent).toContain("Try The Following");
  expect(emptyHost.textContent).toContain("ISC2 Recommends");
  expect(emptyHost.textContent).toContain("Quick Access");

  const host = renderMarkup(
    <SiteSearch
      open
      initialQuery="ISC2"
      placeholder="Search certifications"
      submitLabel="Buscar"
      clearLabel="Limpiar búsqueda"
      action="/search"
      guidanceItems={guidance}
      className="custom-panel"
    />,
  );
  const panel = getPanel(host);
  expect(panel.classList.contains("custom-panel")).toBe(true);
  const form = panel.querySelector<HTMLFormElement>('form[role="search"]');
  if (!form) {
    throw new Error("The search form did not render.");
  }
  expect(form.getAttribute("action")).toBe("/search");
  const input = getInput(host);
  expect(input.value).toBe("ISC2");
  expect(input.getAttribute("placeholder")).toBe("Search certifications");
  expect(
    panel.querySelector('button[type="submit"]')?.getAttribute("aria-label"),
  ).toBe("Buscar");
  expect(
    panel
      .querySelector('button[data-slot="site-search-form-clear"]')
      ?.getAttribute("aria-label"),
  ).toBe("Limpiar búsqueda");
  expect(panel.querySelector('[data-slot="search-guidance"]')).not.toBeNull();
  expect(panel.textContent).toContain("Check your spelling and try again.");
});

test("submits the current query and keeps guidance visible with a non-empty query", () => {
  const queries: string[] = [];
  const { host } = mount(
    <SiteSearch
      open
      guidanceItems={guidance}
      onSubmit={(query) => {
        queries.push(query);
      }}
    />,
  );
  const input = getInput(host);
  typeIn(input, "ISC2");
  const form = host.querySelector<HTMLFormElement>('form[role="search"]');
  if (!form) {
    throw new Error("The search form did not render.");
  }
  expect(submitForm(form).defaultPrevented).toBe(true);
  expect(queries).toEqual(["ISC2"]);
  expect(
    getPanel(host).querySelector('[data-slot="search-guidance"]'),
  ).not.toBeNull();
});

test("opening focuses the search input and closing returns focus to the trigger", () => {
  const triggerRef = createRef<HTMLButtonElement>();
  const tree = (open: boolean) => (
    <div>
      <button ref={triggerRef} type="button">
        Open search
      </button>
      <SiteSearch
        open={open}
        triggerRef={triggerRef}
        guidanceItems={guidance}
      />
    </div>
  );
  const { host, rerender } = mount(tree(false));
  expect(getPanel(host).hidden).toBe(true);

  rerender(tree(true));
  expect(getPanel(host).hidden).toBe(false);
  expect(document.activeElement).toBe(getInput(host));

  rerender(tree(false));
  expect(getPanel(host).hidden).toBe(true);
  expect(document.activeElement).toBe(triggerRef.current);
});

function mountControlled(initialOpen: boolean, initialRouteKey = "/start") {
  const triggerRef = createRef<HTMLButtonElement>();
  const changes: boolean[] = [];
  function Harness({ routeKey }: { routeKey: string }) {
    const [open, setOpen] = useState(initialOpen);
    return (
      <div>
        <button ref={triggerRef} type="button">
          Open search
        </button>
        <button type="button" data-slot="outside">
          Outside
        </button>
        <SiteSearch
          open={open}
          onOpenChange={(next) => {
            changes.push(next);
            setOpen(next);
          }}
          routeKey={routeKey}
          triggerRef={triggerRef}
          guidanceItems={guidance}
        />
      </div>
    );
  }
  const rendered = mount(<Harness routeKey={initialRouteKey} />);
  return { ...rendered, Harness, changes, triggerRef };
}

test("an outside press closes the panel and a press inside keeps it open", () => {
  const outside = mountControlled(true);
  const panel = getPanel(outside.host);
  const outsideButton = outside.host.querySelector<HTMLButtonElement>(
    '[data-slot="outside"]',
  );
  if (!outsideButton) {
    throw new Error("The outside control did not render.");
  }
  flushSync(() => {
    outsideButton.dispatchEvent(new Event("pointerdown", { bubbles: true }));
  });
  expect(panel.hidden).toBe(true);
  expect(outside.changes).toEqual([false]);

  const inside = mountControlled(true);
  const insidePanel = getPanel(inside.host);
  flushSync(() => {
    getInput(inside.host).dispatchEvent(
      new Event("pointerdown", { bubbles: true }),
    );
  });
  expect(insidePanel.hidden).toBe(false);
  expect(inside.changes).toEqual([]);
});

test("Escape closes the panel and returns focus to the trigger", () => {
  const { host, changes, triggerRef } = mountControlled(true);
  const panel = getPanel(host);
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(panel.hidden).toBe(true);
  expect(changes).toEqual([false]);
  expect(document.activeElement).toBe(triggerRef.current);
});

test("a routeKey change closes the panel while an unchanged routeKey keeps it open", async () => {
  const { host, Harness, changes, rerender } = mountControlled(true, "/one");
  expect(changes).toEqual([]);
  expect(getPanel(host).hidden).toBe(false);

  rerender(<Harness routeKey="/two" />);
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(getPanel(host).hidden).toBe(true);
  expect(changes).toEqual([false]);
});

test("is uncontrolled by default and controlled with open and onOpenChange", () => {
  const uncontrolled = mount(<SiteSearch guidanceItems={guidance} />);
  expect(getPanel(uncontrolled.host).hidden).toBe(true);
  uncontrolled.rerender(
    <SiteSearch guidanceItems={guidance} routeKey="/changed" />,
  );
  expect(getPanel(uncontrolled.host).hidden).toBe(true);

  const changes: boolean[] = [];
  const controlled = mount(
    <SiteSearch
      open
      onOpenChange={(next) => {
        changes.push(next);
      }}
      guidanceItems={guidance}
    />,
  );
  expect(getPanel(controlled.host).hidden).toBe(false);
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(changes).toEqual([false]);
  expect(getPanel(controlled.host).hidden).toBe(false);
});
