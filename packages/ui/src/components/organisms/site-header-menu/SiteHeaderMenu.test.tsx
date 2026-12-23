// @vitest-environment jsdom
import { useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeaderIconSubmenu } from "../../molecules/site-header-icon-submenu";
import { SiteHeaderImageCta } from "../../molecules/site-header-image-cta";
import { SiteHeaderMenuInfo } from "../../molecules/site-header-menu-info";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteHeaderMenu } from "./SiteHeaderMenu";

const info = (
  <SiteHeaderMenuInfo
    title="Explore ISC2"
    description="Find the path that fits your career."
  />
);

function textBlock(title: string, href: string) {
  return (
    <SiteHeaderTextSubmenu
      title={title}
      links={[{ label: `${title} overview`, href }]}
    />
  );
}

const iconBlock = (
  <SiteHeaderIconSubmenu
    title="Courses"
    items={[
      {
        icon: (
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" />
          </svg>
        ),
        title: "CC",
        description: "Cybersecurity Foundations",
        href: "/courses/cc",
      },
    ]}
  />
);

const cta = (
  <SiteHeaderImageCta
    href="/ai-security"
    title="AI Security Academy"
    linkText="Explore"
    image={{ src: "https://placehold.org/640x640", alt: "" }}
  />
);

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

function getPanel(host: HTMLElement): HTMLElement {
  const panel = host.querySelector<HTMLElement>(
    '[data-slot="site-header-menu"]',
  );
  if (!panel) {
    throw new Error("The header menu panel did not render.");
  }
  return panel;
}

function mountControlled(initialOpen: boolean, initialRouteKey = "/start") {
  const changes: boolean[] = [];
  function Harness({ routeKey }: { routeKey: string }) {
    const [open, setOpen] = useState(initialOpen);
    return (
      <div>
        <button type="button" data-slot="outside">
          Outside
        </button>
        <SiteHeaderMenu
          open={open}
          onOpenChange={(next) => {
            changes.push(next);
            setOpen(next);
          }}
          routeKey={routeKey}
          label="Main menu"
        >
          {textBlock("Certifications", "/certifications")}
        </SiteHeaderMenu>
      </div>
    );
  }
  const rendered = mount(<Harness routeKey={initialRouteKey} />);
  return { ...rendered, Harness, changes };
}

test("the closed panel is display none and the open panel is a grid with p-8 pt-0 and gap-5", () => {
  const closedHost = renderMarkup(
    <SiteHeaderMenu label="Main menu">
      {textBlock("Certifications", "/certifications")}
    </SiteHeaderMenu>,
  );
  const closedPanel = getPanel(closedHost);
  expect(closedPanel.tagName).toBe("SECTION");
  expect(closedPanel.getAttribute("aria-label")).toBe("Main menu");
  expect(closedPanel.hidden).toBe(true);
  expect(closedPanel.classList.contains("hidden")).toBe(true);
  expect(closedPanel.classList.contains("grid")).toBe(false);
  for (const entry of [
    "absolute",
    "inset-x-0",
    "top-full",
    "z-40",
    "w-full",
    "bg-background",
    "shadow-md",
  ]) {
    expect(closedPanel.classList.contains(entry)).toBe(true);
  }

  const openHost = renderMarkup(
    <SiteHeaderMenu open label="Main menu">
      {textBlock("Certifications", "/certifications")}
    </SiteHeaderMenu>,
  );
  const openPanel = getPanel(openHost);
  expect(openPanel.hidden).toBe(false);
  expect(openPanel.classList.contains("hidden")).toBe(false);
  for (const entry of ["grid", "gap-5", "p-8", "pt-0", "w-full"]) {
    expect(openPanel.classList.contains(entry)).toBe(true);
  }
  expect(openPanel.style.gridTemplateColumns).toBe("repeat(1, 1fr)");
});

test("children render in order with info first and the image CTA last, aligned to the end", () => {
  const host = renderMarkup(
    <SiteHeaderMenu open label="Main menu">
      {cta}
      {textBlock("Second block", "/second")}
      {info}
      {textBlock("Third block", "/third")}
    </SiteHeaderMenu>,
  );
  const panel = getPanel(host);
  expect(panel.style.gridTemplateColumns).toBe("repeat(4, 1fr)");
  const children = Array.from(panel.children);
  expect(children).toHaveLength(4);
  expect(children[0]?.getAttribute("data-slot")).toBe("site-header-menu-info");
  expect(children[1]?.textContent).toContain("Second block");
  expect(children[2]?.textContent).toContain("Third block");
  const ctaWrapper = children[3];
  expect(ctaWrapper?.getAttribute("data-slot")).toBe("site-header-menu-cta");
  expect(ctaWrapper?.classList.contains("justify-end")).toBe(true);
  expect((ctaWrapper as HTMLElement).style.gridColumn).toBe("4");
  expect(
    ctaWrapper?.querySelector('[data-slot="site-header-image-cta"]'),
  ).not.toBeNull();
});

test("columns default to the child count, cap at six, and keep optional blocks optional", () => {
  const sevenBlocks = renderMarkup(
    <SiteHeaderMenu open label="Main menu">
      {Array.from({ length: 7 }, (_, index) =>
        textBlock(`Block ${index + 1}`, `/block-${index + 1}`),
      )}
    </SiteHeaderMenu>,
  );
  expect(getPanel(sevenBlocks).style.gridTemplateColumns).toBe(
    "repeat(6, 1fr)",
  );

  const sixColumns = renderMarkup(
    <SiteHeaderMenu open columns={6} label="Main menu">
      {info}
      {iconBlock}
      {cta}
    </SiteHeaderMenu>,
  );
  const sixPanel = getPanel(sixColumns);
  expect(sixPanel.style.gridTemplateColumns).toBe("repeat(6, 1fr)");
  const ctaWrapper = sixPanel.querySelector<HTMLElement>(
    '[data-slot="site-header-menu-cta"]',
  );
  expect(ctaWrapper?.style.gridColumn).toBe("6");

  const optional = renderMarkup(
    <SiteHeaderMenu open label="Main menu">
      {textBlock("One", "/one")}
      {textBlock("Two", "/two")}
    </SiteHeaderMenu>,
  );
  const optionalPanel = getPanel(optional);
  expect(optionalPanel.style.gridTemplateColumns).toBe("repeat(2, 1fr)");
  expect(
    optionalPanel.querySelector('[data-slot="site-header-menu-info"]'),
  ).toBeNull();
  expect(
    optionalPanel.querySelector('[data-slot="site-header-menu-cta"]'),
  ).toBeNull();
});

test("a fragment around the blocks keeps the info first and the CTA wrapper last", () => {
  const blocks = (
    <>
      {cta}
      {textBlock("Certifications", "/certifications")}
      {info}
    </>
  );
  const host = renderMarkup(
    <SiteHeaderMenu open label="Main menu">
      {blocks}
    </SiteHeaderMenu>,
  );
  const panel = getPanel(host);
  expect(panel.style.gridTemplateColumns).toBe("repeat(3, 1fr)");
  const children = Array.from(panel.children);
  expect(children.map((child) => child.getAttribute("data-slot"))).toEqual([
    "site-header-menu-info",
    "site-header-text-submenu",
    "site-header-menu-cta",
  ]);
  const ctaWrapper = children[2] as HTMLElement;
  expect(ctaWrapper.classList.contains("justify-end")).toBe(true);
  expect(ctaWrapper.style.gridColumn).toBe("3");
});

test("the panel has no animation classes and takes its border from the header only", () => {
  const host = renderMarkup(
    <header className="border-b border-border">
      <SiteHeaderMenu open label="Main menu">
        {info}
        {textBlock("Certifications", "/certifications")}
        {cta}
      </SiteHeaderMenu>
    </header>,
  );
  const panel = getPanel(host);
  expect(panel.closest("header")).not.toBeNull();
  for (const token of panel.className.split(/\s+/)) {
    expect(token.startsWith("border")).toBe(false);
    expect(token).not.toMatch(/^(transition|duration|animate|ease)-/);
  }
  expect(panel.getAttribute("style") ?? "").not.toMatch(/transition|border/);
});

test("the panel exposes its label and has no trigger association", () => {
  const host = renderMarkup(
    <SiteHeaderMenu open label="Main menu">
      {textBlock("Certifications", "/certifications")}
    </SiteHeaderMenu>,
  );
  const panel = getPanel(host);
  expect(panel.getAttribute("aria-label")).toBe("Main menu");
  expect(panel.getAttribute("aria-controls")).toBeNull();
  expect(panel.id).toBe("");
});

test("the links keep DOM and tab order from info through the last CTA block", () => {
  const host = renderMarkup(
    <SiteHeaderMenu open label="Main menu">
      {cta}
      {textBlock("Certifications", "/certifications")}
      {info}
      {textBlock("Training", "/training")}
    </SiteHeaderMenu>,
  );
  const panel = getPanel(host);
  const links = Array.from(panel.querySelectorAll<HTMLElement>("a[href]"));
  expect(links.map((link) => link.getAttribute("href"))).toEqual([
    "/certifications",
    "/training",
    "/ai-security",
  ]);
  for (const link of links) {
    expect(link.tabIndex).toBe(0);
  }
});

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
  const link = inside.host.querySelector<HTMLAnchorElement>("a[href]");
  if (!link) {
    throw new Error("The menu link did not render.");
  }
  flushSync(() => {
    link.dispatchEvent(new Event("pointerdown", { bubbles: true }));
  });
  expect(insidePanel.hidden).toBe(false);
  expect(inside.changes).toEqual([]);
});

test("Escape closes the panel and prevents the default action", () => {
  const { host, changes } = mountControlled(true);
  const panel = getPanel(host);
  const event = new KeyboardEvent("keydown", {
    key: "Escape",
    bubbles: true,
    cancelable: true,
  });
  flushSync(() => {
    document.dispatchEvent(event);
  });
  expect(panel.hidden).toBe(true);
  expect(changes).toEqual([false]);
  expect(event.defaultPrevented).toBe(true);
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
  const uncontrolled = mount(
    <SiteHeaderMenu label="Main menu">
      {textBlock("Certifications", "/certifications")}
    </SiteHeaderMenu>,
  );
  expect(getPanel(uncontrolled.host).hidden).toBe(true);
  uncontrolled.rerender(
    <SiteHeaderMenu label="Main menu" routeKey="/changed">
      {textBlock("Certifications", "/certifications")}
    </SiteHeaderMenu>,
  );
  expect(getPanel(uncontrolled.host).hidden).toBe(true);

  const changes: boolean[] = [];
  const controlled = mount(
    <SiteHeaderMenu
      open
      label="Main menu"
      onOpenChange={(next) => {
        changes.push(next);
      }}
    >
      {textBlock("Certifications", "/certifications")}
    </SiteHeaderMenu>,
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
