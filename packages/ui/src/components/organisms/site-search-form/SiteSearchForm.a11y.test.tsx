import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { SiteSearchForm } from "./SiteSearchForm";

const copy = {
  triggerLabel: "Buscar",
  closeLabel: "Cerrar",
  label: "Buscar en el capítulo",
  submitLabel: "Buscar",
  placeholder: "Eventos, páginas…",
};

test("the closed trigger is named and has no axe violations", async () => {
  document.body.innerHTML = renderToStaticMarkup(<SiteSearchForm {...copy} />);
  const trigger = document.querySelector(
    '[data-slot="site-search-form-trigger"]',
  );
  expect(trigger?.tagName).toBe("BUTTON");
  expect(trigger?.textContent).toBe("Buscar");
  expect(document.querySelectorAll("button").length).toBe(1);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("the open panel is one named search landmark and not a modal", async () => {
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<SiteSearchForm {...copy} defaultOpen />);
  });
  const trigger = host.querySelector<HTMLButtonElement>(
    '[data-slot="site-search-form-trigger"]',
  );
  if (!trigger) {
    throw new Error("Trigger did not render.");
  }
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  const regions = host.querySelectorAll('search, [role="search"]');
  expect(regions.length).toBe(1);
  expect(regions[0]?.getAttribute("aria-label")).toBe("Buscar en el capítulo");
  const input = host.querySelector("input");
  expect(input?.labels?.[0]?.textContent).toBe("Buscar en el capítulo");
  expect(host.querySelector("[aria-modal]")).toBeNull();
  expect(host.querySelector('[role="dialog"]')).toBeNull();
  expect(host.querySelector("[inert]")).toBeNull();
  const unnamed = [...host.querySelectorAll("button, input, a")].filter(
    (element) => {
      const labelled =
        element.getAttribute("aria-label") ?? element.textContent?.trim() ?? "";
      const labels = (element as HTMLInputElement).labels;
      return labelled.length === 0 && !labels?.length;
    },
  );
  expect(unnamed).toEqual([]);
  await expectNoA11yViolations(host.innerHTML);
});
