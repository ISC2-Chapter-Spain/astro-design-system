// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { NavDropdown } from "./NavDropdown";

const events = {
  label: "Eventos",
  items: [
    { label: "Próximos", href: "/eventos" },
    { label: "Archivo", href: "/eventos/archivo" },
  ],
};

function mount(node: React.ReactNode): {
  host: HTMLDivElement;
  root: ReturnType<typeof createRoot>;
} {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return { host, root };
}

function cleanup(host: HTMLDivElement, root: ReturnType<typeof createRoot>) {
  root.unmount();
  host.remove();
  document.body.innerHTML = "";
}

function press(target: Element, key: string) {
  flushSync(() => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
    );
  });
}

function pointerDown(target: Element) {
  flushSync(() => {
    target.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, cancelable: true }),
    );
  });
}

function trigger(host: HTMLElement): HTMLButtonElement {
  const button = host.querySelector<HTMLButtonElement>("button");
  if (!button) {
    throw new Error("Nav dropdown did not render a trigger.");
  }
  return button;
}

function menuItemLinks(host: HTMLElement): HTMLAnchorElement[] {
  return [...host.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]')];
}

test("pairs the trigger with the panel in both states and names the panel", () => {
  const closed = renderToStaticMarkup(<NavDropdown {...events} />);
  const button = closed.match(/<button[^>]*>/)?.[0] ?? "";
  const panelId = button.match(/aria-controls="([^"]+)"/)?.[1];
  expect(button).toContain('aria-expanded="false"');
  expect(button).toContain('aria-haspopup="menu"');
  expect(panelId).toBeTruthy();
  expect(closed).not.toContain('role="menu"');

  const open = renderToStaticMarkup(<NavDropdown {...events} defaultOpen />);
  const openTrigger = open.match(/<button[^>]*>/)?.[0] ?? "";
  const triggerId = openTrigger.match(/id="([^"]+)"/)?.[1];
  const panel = open.match(/<div(?=[^>]*role="menu")[^>]*>/)?.[0] ?? "";
  expect(openTrigger).toContain('aria-expanded="true"');
  expect(openTrigger).toContain(`aria-controls="${panelId}"`);
  expect(panel).toContain(`id="${panelId}"`);
  expect(panel).toContain(`aria-labelledby="${triggerId}"`);
  const links = [...open.matchAll(/<a[^>]*role="menuitem"[^>]*>/g)].map(
    (match) => match[0],
  );
  expect(links).toHaveLength(2);
  expect(links[0]).toContain('href="/eventos"');
  expect(links[1]).toContain('href="/eventos/archivo"');
  expect(open).toContain(">Próximos</a>");
  expect(open).toContain(">Archivo</a>");
});

test("flat panel items render through the Link atom", () => {
  const open = renderToStaticMarkup(<NavDropdown {...events} defaultOpen />);
  const links = [...open.matchAll(/<a[^>]*role="menuitem"[^>]*>/g)].map(
    (match) => match[0],
  );
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    expect(link).toContain('data-slot="link"');
    expect(link).toContain("underline-offset-4");
    expect(link).not.toContain("underline ");
    expect(link).toContain("flex!");
    expect(link).toContain("text-inherit!");
  }
});

test("nav dropdown renders no raw anchor", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(path.join(directory, "NavDropdown.tsx"), "utf8");
  expect(source).not.toMatch(/<a[\s>]/);
  expect(source).toContain('from "../../atoms/link"');
});

test("renders the trigger as a rounded disclosure row with a decorative chevron", () => {
  const html = renderToStaticMarkup(<NavDropdown {...events} />);
  const button = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(button).toContain('type="button"');
  expect(button).toContain("rounded-sm");
  expect(button).toContain("px-4");
  expect(button).toContain("py-2");
  expect(button).toContain("md:px-3");
  expect(button).toContain("md:py-1");
  expect(button).toContain("text-left");
  expect(button).toContain("hover:bg-accent");
  expect(button).toContain("hover:text-accent-foreground");
  expect(button).toContain("focus-visible:ring-ring");
  expect(button).not.toContain("style=");
  expect(button).not.toContain("tabindex");
  expect(html.match(/<svg/g) ?? []).toHaveLength(1);
  const caret = html.match(/<svg[^>]*>/)?.[0] ?? "";
  expect(caret).toContain('data-slot="nav-dropdown-caret"');
  expect(caret).toContain('aria-hidden="true"');
  expect(caret).toContain("pointer-events-none");
  expect(caret).toContain('data-state="closed"');
  expect(html).toContain('<path d="m6 9 6 6 6-6"></path>');
});

test("opens on click and on Enter or Space without moving focus", () => {
  const { host, root } = mount(<NavDropdown {...events} />);
  const button = trigger(host);
  button.focus();
  flushSync(() => {
    button.click();
  });
  expect(host.querySelector('[role="menu"]')).toBeTruthy();
  expect(button.getAttribute("aria-expanded")).toBe("true");
  expect(document.activeElement).toBe(button);

  press(button, "Enter");
  expect(host.querySelector('[role="menu"]')).toBeNull();
  expect(button.getAttribute("aria-expanded")).toBe("false");

  press(button, " ");
  expect(host.querySelector('[role="menu"]')).toBeTruthy();
  press(button, " ");
  expect(host.querySelector('[role="menu"]')).toBeNull();
  cleanup(host, root);
});

test("moves through items with arrows and Home/End, and Escape restores focus", () => {
  const { host, root } = mount(<NavDropdown {...events} />);
  const button = trigger(host);
  button.focus();
  flushSync(() => {
    button.click();
  });
  const links = menuItemLinks(host);
  expect(links).toHaveLength(2);

  press(host.querySelector('[role="menu"]') as Element, "ArrowDown");
  expect(document.activeElement).toBe(links[0]);
  press(links[0] as Element, "ArrowDown");
  expect(document.activeElement).toBe(links[1]);
  press(links[1] as Element, "ArrowDown");
  expect(document.activeElement).toBe(links[0]);
  press(links[0] as Element, "ArrowUp");
  expect(document.activeElement).toBe(links[1]);
  press(links[1] as Element, "Home");
  expect(document.activeElement).toBe(links[0]);
  press(links[0] as Element, "End");
  expect(document.activeElement).toBe(links[1]);

  press(links[1] as Element, "Escape");
  expect(host.querySelector('[role="menu"]')).toBeNull();
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(button);
  cleanup(host, root);
});

test("closes on an outside press without stealing focus, and on Tab", () => {
  const outside = document.createElement("button");
  outside.textContent = "Other";
  document.body.append(outside);
  const { host, root } = mount(<NavDropdown {...events} />);
  const button = trigger(host);
  flushSync(() => {
    button.click();
  });
  outside.focus();
  pointerDown(outside);
  expect(host.querySelector('[role="menu"]')).toBeNull();
  expect(document.activeElement).toBe(outside);

  flushSync(() => {
    button.click();
  });
  expect(host.querySelector('[role="menu"]')).toBeTruthy();
  const link = menuItemLinks(host)[0] as HTMLAnchorElement;
  link.focus();
  press(link, "Tab");
  expect(host.querySelector('[role="menu"]')).toBeNull();
  cleanup(host, root);
  outside.remove();
});

test("uses the caller copy for English", () => {
  const html = renderToStaticMarkup(
    <NavDropdown
      label="Events"
      items={[
        { label: "Upcoming", href: "/events" },
        { label: "Archive", href: "/events/archive" },
      ]}
    />,
  );
  expect(html).toContain(">Events</span>");
  expect(html).toContain("Events");
  expect(html).not.toContain("Eventos");
});

test("nav dropdown source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "NavDropdown.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Eventos|Próximos|Archivo|Upcoming|Archive)["']/,
    );
  }
});

const about = {
  label: "Sobre ISC2",
  title: "Sobre ISC2",
  columns: [
    {
      heading: "Nuestra asociación",
      items: [{ label: "Quiénes somos", href: "/sobre" }],
    },
    { items: [{ label: "Contacto", href: "/contacto-us" }] },
    {
      heading: "Programas",
      items: [
        { label: "Investigación", href: "/investigacion" },
        {
          label: "Becas",
          href: "https://www.iamcybersafe.org/s/scholarships",
          external: true,
        },
      ],
    },
  ],
};

test("the grouped panel is a labelled region with headings, not a menu", () => {
  const html = renderToStaticMarkup(<NavDropdown {...about} defaultOpen />);
  const button = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(button).toContain('aria-expanded="true"');
  expect(button).not.toContain("aria-haspopup");
  const triggerId = button.match(/id="([^"]+)"/)?.[1];
  const panelId = button.match(/aria-controls="([^"]+)"/)?.[1];
  const panel = html.match(/<section[^>]*>/)?.[0] ?? "";
  expect(panel).toContain(`id="${panelId}"`);
  expect(panel).toContain(`aria-labelledby="${triggerId}"`);
  expect(html).not.toContain('role="menu"');
  expect(html).not.toContain('role="menuitem"');
  expect(html).toContain(">Sobre ISC2</h2>");
  expect(
    [...html.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map((m) => m[1]),
  ).toEqual(["Nuestra asociación", "Programas"]);
  expect(html).toContain('data-slot="site-header-menu"');
  expect(html).not.toContain("style=");
  const external =
    html.match(/<a[^>]*href="https:\/\/www\.iamcybersafe\.org[^>]*>/)?.[0] ??
    "";
  expect(external).toContain('target="_blank"');
  expect(external).toContain('rel="noopener noreferrer"');
});

test("a flat item marked external opens in a new browsing context", () => {
  const html = renderToStaticMarkup(
    <NavDropdown
      label="Eventos"
      defaultOpen
      items={[
        { label: "Próximos", href: "/eventos" },
        { label: "Sede", href: "https://www.isc2.org/", external: true },
      ]}
    />,
  );
  const external =
    html.match(/<a[^>]*href="https:\/\/www\.isc2\.org\/"[^>]*>/)?.[0] ?? "";
  expect(external).toContain('target="_blank"');
  expect(external).toContain('rel="noopener noreferrer"');
});

test("the grouped panel closes with Escape and returns focus to the trigger", () => {
  const { host, root } = mount(<NavDropdown {...about} />);
  const button = trigger(host);
  button.focus();
  flushSync(() => {
    button.click();
  });
  const link = host.querySelector<HTMLAnchorElement>(
    '[data-slot="site-header-menu-link"]',
  );
  expect(link).toBeTruthy();
  link?.focus();
  press(link as Element, "Escape");
  expect(host.querySelector('[data-slot="site-header-menu"]')).toBeNull();
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(button);
  cleanup(host, root);
});

test("the grouped panel leaves the arrow keys to the browser and closes on Tab", () => {
  const { host, root } = mount(<NavDropdown {...about} />);
  const button = trigger(host);
  flushSync(() => {
    button.click();
  });
  const links = [
    ...host.querySelectorAll<HTMLAnchorElement>(
      '[data-slot="site-header-menu-link"]',
    ),
  ];
  expect(links).toHaveLength(4);
  links[0]?.focus();
  press(links[0] as Element, "ArrowDown");
  expect(document.activeElement).toBe(links[0]);
  expect(host.querySelector('[data-slot="site-header-menu"]')).toBeTruthy();
  press(links[0] as Element, "Tab");
  expect(host.querySelector('[data-slot="site-header-menu"]')).toBeNull();
  cleanup(host, root);
});

test("the grouped panel renders into the given container and an inside press keeps it open", () => {
  const container = document.createElement("div");
  document.body.append(container);
  const { host, root } = mount(
    <NavDropdown {...about} panelContainer={container} />,
  );
  const button = trigger(host);
  flushSync(() => {
    button.click();
  });
  expect(host.querySelector('[data-variant="mega"]')).toBeNull();
  const panel = container.querySelector<HTMLElement>(
    'section[data-slot="nav-dropdown-panel"][data-variant="mega"]',
  );
  expect(panel?.getAttribute("aria-labelledby")).toBe(button.id);
  expect(panel?.className).not.toContain("absolute");
  expect(
    container.querySelectorAll('[data-slot="site-header-menu-link"]'),
  ).toHaveLength(4);
  const link = container.querySelector<HTMLElement>(
    '[data-slot="site-header-menu-link"]',
  );
  if (!link) {
    throw new Error("The grouped panel rendered no link.");
  }
  pointerDown(link);
  expect(container.querySelector('[data-variant="mega"]')).not.toBeNull();
  pointerDown(document.body);
  expect(container.querySelector('[data-variant="mega"]')).toBeNull();
  cleanup(host, root);
  container.remove();
});

test("an outside press closes the grouped panel without moving focus", () => {
  const outside = document.createElement("button");
  outside.textContent = "Otro";
  document.body.append(outside);
  const { host, root } = mount(<NavDropdown {...about} />);
  const button = trigger(host);
  flushSync(() => {
    button.click();
  });
  outside.focus();
  pointerDown(outside);
  expect(host.querySelector('[data-slot="site-header-menu"]')).toBeNull();
  expect(document.activeElement).toBe(outside);
  cleanup(host, root);
  outside.remove();
});
