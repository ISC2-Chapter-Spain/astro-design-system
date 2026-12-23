// @vitest-environment jsdom
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteSearchForm } from "./SiteSearchForm";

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

function getInput(host: HTMLElement): HTMLInputElement {
  const input = host.querySelector<HTMLInputElement>('input[type="text"]');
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

test("renders a search form with action and handles submit navigation", () => {
  const rendered = mount(<SiteSearchForm action="/search" />);
  const renderedForm = rendered.host.querySelector<HTMLFormElement>(
    'form[role="search"]',
  );
  if (!renderedForm) {
    throw new Error("The search form did not render.");
  }
  expect(renderedForm.getAttribute("role")).toBe("search");
  expect(renderedForm.getAttribute("action")).toBe("/search");
  expect(renderedForm.noValidate).toBe(true);
  expect(renderedForm.getAttribute("data-slot")).toBe("site-search-form");
  for (const entry of ["w-full", "relative", "flex", "items-center"]) {
    expect(renderedForm.className).toContain(entry);
  }

  const queries: string[] = [];
  const withAction = mount(
    <SiteSearchForm
      action="/search"
      onSubmit={(query) => {
        queries.push(query);
      }}
    />,
  );
  typeIn(getInput(withAction.host), "ISC2");
  const actionForm = withAction.host.querySelector<HTMLFormElement>(
    'form[role="search"]',
  );
  if (!actionForm) {
    throw new Error("The search form did not render.");
  }
  expect(submitForm(actionForm).defaultPrevented).toBe(false);
  expect(queries).toEqual(["ISC2"]);

  const withoutAction = mount(
    <SiteSearchForm
      onSubmit={(query) => {
        queries.push(query);
      }}
    />,
  );
  typeIn(getInput(withoutAction.host), "CC");
  const plainForm = withoutAction.host.querySelector<HTMLFormElement>(
    'form[role="search"]',
  );
  if (!plainForm) {
    throw new Error("The search form did not render.");
  }
  expect(submitForm(plainForm).defaultPrevented).toBe(true);
  expect(queries).toEqual(["ISC2", "CC"]);
});

test("disables submit while empty and clears the query while keeping focus", () => {
  const { host } = mount(<SiteSearchForm />);
  const input = getInput(host);
  const submit = host.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!submit) {
    throw new Error("The submit button did not render.");
  }
  expect(submit.disabled).toBe(true);
  expect(
    host.querySelector('button[aria-label="Clear search query"]'),
  ).toBeNull();

  typeIn(input, "ISC2");
  expect(submit.disabled).toBe(false);
  const clear = host.querySelector<HTMLButtonElement>(
    'button[aria-label="Clear search query"]',
  );
  if (!clear) {
    throw new Error("The clear button did not render.");
  }
  flushSync(() => {
    clear.click();
  });
  expect(input.value).toBe("");
  expect(document.activeElement).toBe(input);
  expect(
    host.querySelector('button[aria-label="Clear search query"]'),
  ).toBeNull();
  expect(submit.disabled).toBe(true);
});

test("uses internal state by default and becomes controlled with value and onChange", () => {
  const queries: string[] = [];
  const uncontrolled = mount(
    <SiteSearchForm
      defaultValue="ISC2"
      onSubmit={(query) => {
        queries.push(query);
      }}
    />,
  );
  const input = getInput(uncontrolled.host);
  expect(input.value).toBe("ISC2");
  typeIn(input, "CC");
  expect(input.value).toBe("CC");
  const form = uncontrolled.host.querySelector<HTMLFormElement>("form");
  if (!form) {
    throw new Error("The search form did not render.");
  }
  submitForm(form);
  expect(queries).toEqual(["CC"]);

  const changes: string[] = [];
  const controlled = mount(
    <SiteSearchForm
      value="ISC2"
      onChange={(value) => {
        changes.push(value);
      }}
    />,
  );
  const controlledInput = getInput(controlled.host);
  expect(controlledInput.value).toBe("ISC2");
  typeIn(controlledInput, "Security");
  expect(changes).toEqual(["Security"]);
  expect(controlledInput.value).toBe("ISC2");
  controlled.rerender(
    <SiteSearchForm
      value="CC"
      onChange={(value) => {
        changes.push(value);
      }}
    />,
  );
  expect(getInput(controlled.host).value).toBe("CC");
});

test("uses the reference input styling and focus transition", () => {
  const html = renderToStaticMarkup(<SiteSearchForm />);
  const input = html.match(/<input[^>]*type="text"[^>]*>/)?.[0] ?? "";
  for (const entry of [
    "w-full",
    "transition-all",
    "duration-700",
    "border-1",
    "border-muted-foreground",
    "h-14",
    "rounded-md",
    "bg-muted",
    "pl-10",
    "focus:border-2",
    "focus:border-primary",
    "focus:rounded-full",
  ]) {
    expect(input).toContain(entry);
  }
});

test("sets the default and custom input attributes", () => {
  const { host } = mount(<SiteSearchForm />);
  const input = getInput(host);
  expect(input.getAttribute("type")).toBe("text");
  expect(input.getAttribute("enterkeyhint")).toBe("search");
  expect(input.getAttribute("maxlength")).toBe("512");
  expect(input.getAttribute("autocomplete")).toBe("off");
  expect(input.getAttribute("autocorrect")).toBe("off");
  expect(input.getAttribute("autocapitalize")).toBe("off");
  expect(input.getAttribute("spellcheck")).toBe("false");
  expect(input.getAttribute("aria-autocomplete")).toBe("both");
  expect(input.getAttribute("placeholder")).toBe("Search ISC2...");
  expect(input.getAttribute("aria-label")).toBe("Search ISC2...");

  const custom = mount(
    <SiteSearchForm
      placeholder="Buscar en el capítulo..."
      maxLength={128}
      autocomplete="list"
    />,
  );
  const customInput = getInput(custom.host);
  expect(customInput.getAttribute("placeholder")).toBe(
    "Buscar en el capítulo...",
  );
  expect(customInput.getAttribute("maxlength")).toBe("128");
  expect(customInput.getAttribute("aria-autocomplete")).toBe("list");
});

test("exposes accessible names for the input and its buttons", () => {
  const { host } = mount(<SiteSearchForm />);
  const input = getInput(host);
  const submit = host.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!submit) {
    throw new Error("The submit button did not render.");
  }
  expect(input.getAttribute("aria-label")).toBe("Search ISC2...");
  expect(submit.getAttribute("aria-label")).toBe("Search");

  typeIn(input, "ISC2");
  expect(
    host
      .querySelector('button[aria-label="Clear search query"]')
      ?.getAttribute("aria-label"),
  ).toBe("Clear search query");

  const custom = renderToStaticMarkup(
    <SiteSearchForm
      value="ISC2"
      onChange={() => {}}
      submitLabel="Buscar"
      clearLabel="Limpiar búsqueda"
    />,
  );
  expect(custom).toContain('aria-label="Buscar"');
  expect(custom).toContain('aria-label="Limpiar búsqueda"');
});
