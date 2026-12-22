// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { act, createRef } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Button } from "./Button";
import { type ButtonProps, buttonVariants } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return match?.[1]?.split(" ") ?? [];
}

const base = [
  "inline-flex",
  "items-center",
  "justify-center",
  "gap-2",
  "whitespace-nowrap",
  "rounded-md",
  "hover:rounded-full",
  "text-sm",
  "font-medium",
  "transition-[color,background-color,border-color,border-radius,text-decoration-color,fill,stroke]",
  "motion-reduce:transition-none",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:pointer-events-none",
  "disabled:opacity-50",
];

test("defaults to the primary control", () => {
  expect(buttonVariants({})).toBe(
    [
      ...base,
      "bg-primary",
      "text-primary-foreground",
      "h-9",
      "px-4",
      "py-2",
    ].join(" "),
  );
  const html = renderToStaticMarkup(<Button id="save">Save</Button>);
  expect(html.startsWith("<button")).toBe(true);
  expect(html).toContain('id="save"');
  expect(html).toContain('data-slot="button"');
  expect(html).toContain(">Save<");
  expect(html).not.toContain("style=");
  expect(classes(html)).toEqual([
    ...base,
    "bg-primary",
    "text-primary-foreground",
    "h-9",
    "px-4",
    "py-2",
  ]);
});

test("variants use semantic pairs", () => {
  expect(buttonVariants({ variant: "destructive" })).toContain(
    "bg-destructive",
  );
  expect(buttonVariants({ variant: "destructive" })).toContain("text-white");
  expect(buttonVariants({ variant: "outline" })).toContain("border-border");
  expect(buttonVariants({ variant: "outline" })).toContain("bg-background");
  expect(buttonVariants({ variant: "secondary" })).toContain("bg-secondary");
  expect(buttonVariants({ variant: "secondary" })).toContain(
    "text-secondary-foreground",
  );
  expect(buttonVariants({ variant: "link" })).toContain("text-link");
  expect(buttonVariants({ variant: "link" })).toContain("underline-offset-4");
  expect(buttonVariants({ variant: "link" })).not.toContain("bg-primary");
});

test("hover changes the radius instead of any colour", () => {
  const variants = [
    "default",
    "destructive",
    "outline",
    "secondary",
    "ghost",
    "link",
  ] as const;
  const baseClasses = buttonVariants({}).split(" ");
  const focusRing = baseClasses.filter((entry) =>
    entry.startsWith("focus-visible:"),
  );

  expect(focusRing).toContain("focus-visible:ring-ring");
  expect(focusRing.join(" ")).not.toContain("rounded");
  for (const variant of variants) {
    const classes = buttonVariants({ variant }).split(" ");
    expect(classes.join(" ")).not.toMatch(/hover:(?:bg|text)-/);
    expect(classes).toContain("hover:rounded-full");
    expect(classes).toContain("rounded-md");
    expect(classes.join(" ")).toMatch(/transition-\[[^\]]*border-radius/);
    expect(classes).toContain("motion-reduce:transition-none");
  }
  expect(buttonVariants({ variant: "link" })).toContain("hover:underline");
  expect(buttonVariants({ size: "icon" })).toContain("hover:rounded-full");
});

test("sizes stay on the control scale", () => {
  expect(buttonVariants({ size: "sm" })).toContain("h-8");
  expect(buttonVariants({ size: "sm" })).toContain("px-3");
  expect(buttonVariants({ size: "lg" })).toContain("h-10");
  expect(buttonVariants({ size: "lg" })).toContain("px-8");
  expect(buttonVariants({ size: "icon" })).toContain("h-9");
  expect(buttonVariants({ size: "icon" })).toContain("w-9");
  expect(buttonVariants({ size: "icon" })).not.toContain("px-4");
});

test("forwards type and disabled, and appends a class name", () => {
  const html = renderToStaticMarkup(
    <Button type="submit" disabled className="w-full">
      Send
    </Button>,
  );
  expect(html).toContain('type="submit"');
  expect(html).toContain("disabled");
  expect(classes(html)).toContain("w-full");
  expect(classes(html)).toContain("disabled:opacity-50");
});

test("asChild renders the child element", () => {
  const html = renderToStaticMarkup(
    <Button asChild>
      <a href="/ds">Catalog</a>
    </Button>,
  );
  expect(html.startsWith("<a")).toBe(true);
  expect(html).toContain('href="/ds"');
  expect(html).toContain('data-slot="button"');
  expect(html).toContain("bg-primary");
  expect(html).not.toContain("<button");
});

test("keeps the caller's data-slot when the caller supplies one", () => {
  const html = renderToStaticMarkup(
    <Button data-slot="site-header-search-trigger">Abrir</Button>,
  );
  expect(html).toContain('data-slot="site-header-search-trigger"');
  expect(html).not.toContain('data-slot="button"');
});

test("accepts the React 19 ref prop like Input does", () => {
  const ref = createRef<HTMLButtonElement>();
  const props: ButtonProps = { ref, type: "button", children: "Save" };
  const html = renderToStaticMarkup(<Button {...props} />);
  expect(html).toContain('type="button"');
  expect(html).toContain(">Save</button>");
});

test("rejects a variant or size outside the shadcn set", () => {
  expect(() => buttonVariants({ variant: "success" as "default" })).toThrow(
    /variant/,
  );
  expect(() => buttonVariants({ size: "xl" as "default" })).toThrow(/size/);
});

test("siteHeaderMenuTrigger renders the label and a chevron hidden at rest", () => {
  const html = renderToStaticMarkup(
    <Button variant="siteHeaderMenuTrigger">Certification</Button>,
  );
  expect(html.startsWith("<button")).toBe(true);
  expect(html).toContain('type="button"');
  expect(html).toMatch(/>Certification<svg/);
  expect(html).toContain('data-slot="button-chevron"');
  expect(html).toContain('aria-hidden="true"');
  expect(html).not.toContain("style=");
  expect(html.match(/<svg/g)).toHaveLength(1);
  const button = classes(html);
  expect(button).toContain("group");
  expect(button).toContain("w-full");
  expect(button).toContain("justify-between!");
  expect(button).toContain("hover:bg-accent");
  expect(button).toContain("active:bg-accent");
  expect(button).toContain("hover:text-foreground");
  expect(button).toContain("focus-visible:ring-primary!");
  expect(button).toContain("focus-visible:outline-none");
  expect(button).toContain("hover:rounded-none!");
  const chevron = html.match(/<svg[^>]*class="([^"]*)"/)?.[1]?.split(" ") ?? [];
  expect(chevron).toContain("opacity-0");
  expect(chevron).toContain("group-hover:opacity-100");
  expect(chevron).toContain("group-aria-expanded:opacity-100");
  expect(chevron).toContain("group-aria-expanded:rotate-180");
  expect(chevron).toContain("pointer-events-none");
  expect(renderToStaticMarkup(<Button>Save</Button>)).not.toContain("<svg");
});

test("siteHeaderMenuTrigger forwards aria-expanded and aria-controls and calls onClick once per click", async () => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  let clicks = 0;
  try {
    await act(async () => {
      root.render(
        <Button
          variant="siteHeaderMenuTrigger"
          aria-expanded="true"
          aria-controls="site-header-menu-certification"
          onClick={() => {
            clicks += 1;
          }}
        >
          Certification
        </Button>,
      );
    });
    const button = container.querySelector("button");
    if (!button) {
      throw new Error("Menu trigger did not render a button.");
    }
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(button.getAttribute("aria-controls")).toBe(
      "site-header-menu-certification",
    );
    expect(button.getAttribute("type")).toBe("button");
    await act(async () => {
      button.click();
    });
    expect(clicks).toBe(1);
  } finally {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  }
});

test("button source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Button.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
