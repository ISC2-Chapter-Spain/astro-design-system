import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";
import {
  tabsContentVariants,
  tabsListVariants,
  tabsTriggerVariants,
} from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

test("the selected tab is named and the other tab is not", () => {
  const html = renderToStaticMarkup(
    <Tabs defaultValue="events">
      <TabsList>
        <TabsTrigger value="events">Events</TabsTrigger>
        <TabsTrigger value="about">About</TabsTrigger>
      </TabsList>
      <TabsContent value="events">Next session</TabsContent>
      <TabsContent value="about">Madrid</TabsContent>
    </Tabs>,
  );
  expect(html).toContain('role="tablist"');
  expect(html).toContain(">Events<");
  expect(html).toContain(">About<");
  expect(html).toContain('aria-selected="true"');
  expect(html).toContain('aria-selected="false"');
  expect(html).toContain("Next session");
  expect(html).not.toContain("Madrid");
  expect(html).toContain('data-slot="tabs"');
  expect(html).toContain('data-slot="tabs-list"');
  expect(html).toContain('data-slot="tabs-trigger"');
  expect(html).toContain('data-slot="tabs-content"');
  const trigger = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(trigger).not.toContain("style=");
  expect(classes(html)).toContain("bg-muted");
});

test("the list and the active trigger use the muted and background tokens", () => {
  const list = tabsListVariants({}).split(" ");
  expect(list).toContain("bg-muted");
  expect(list).toContain("text-muted-foreground");
  expect(list).toContain("p-1");

  const trigger = tabsTriggerVariants({}).split(" ");
  expect(trigger).toContain("data-[state=active]:bg-background");
  expect(trigger).toContain("data-[state=active]:text-foreground");
  expect(trigger).toContain("focus-visible:ring-ring");
  expect(trigger).toContain("disabled:opacity-50");
});

test("the list fills its parent instead of sizing to its labels", () => {
  const list = tabsListVariants({}).split(" ");
  expect(list).toContain("flex");
  expect(list).toContain("w-full");
  expect(list).not.toContain("inline-flex");
  expect(list.filter((entry) => /^h-/.test(entry))).toEqual([]);
});

test("the triggers share the list width and wrap a long label", () => {
  const trigger = tabsTriggerVariants({}).split(" ");
  expect(trigger).toContain("flex-1");
  expect(trigger).toContain("min-w-0");
  expect(trigger).toContain("text-center");
  expect(trigger).not.toContain("whitespace-nowrap");
  expect(trigger).not.toContain("truncate");
  expect(trigger).not.toContain("text-ellipsis");
});

test("a long label keeps its full name inside the wrapped trigger", () => {
  const label = "Certification interest and chapter events for members";
  const html = renderToStaticMarkup(
    <Tabs defaultValue="long">
      <TabsList>
        <TabsTrigger value="long">{label}</TabsTrigger>
      </TabsList>
      <TabsContent value="long">Madrid</TabsContent>
    </Tabs>,
  );
  expect(html).toContain(`>${label}<`);
  expect(html).not.toContain("title=");
});

test("a disabled trigger stays disabled", () => {
  const html = renderToStaticMarkup(
    <Tabs defaultValue="events">
      <TabsList>
        <TabsTrigger value="events">Events</TabsTrigger>
        <TabsTrigger value="archive" disabled>
          Archive
        </TabsTrigger>
      </TabsList>
    </Tabs>,
  );
  expect(html).toContain("disabled");
  expect(html).toContain(">Archive<");
});

test("the bar variant scrolls one row and paints the selected border with the primary token", () => {
  const list = tabsListVariants({ variant: "bar" }).split(" ");
  expect(list).toContain("flex-nowrap");
  expect(list).toContain("space-x-8");
  expect(list).toContain("overflow-auto");
  expect(list).toContain("overscroll-x-auto");
  expect(list).toContain("border-y");
  expect(list).toContain("border-border");
  expect(list).toContain("px-1");
  expect(list).toContain("py-6");
  expect(list).not.toContain("justify-center");
  expect(list).not.toContain("bg-muted");

  const trigger = tabsTriggerVariants({ variant: "bar" }).split(" ");
  expect(trigger).toContain("whitespace-nowrap");
  expect(trigger).toContain("rounded-full");
  expect(trigger).toContain("border-2");
  expect(trigger).toContain("border-transparent");
  expect(trigger).toContain("px-3");
  expect(trigger).toContain("py-1");
  expect(trigger).toContain("data-[state=active]:border-primary");
  expect(trigger).toContain("focus-visible:ring-ring");
  expect(trigger).not.toContain("flex-1");
  expect(trigger).not.toContain("flex-wrap");

  const content = tabsContentVariants({ variant: "bar" }).split(" ");
  expect(content).not.toContain("mt-2");
  expect(content).toContain("focus-visible:ring-ring");
});

test("the default variant still uses the muted segmented list", () => {
  expect(tabsListVariants({}).split(" ")).toContain("bg-muted");
  expect(tabsListVariants({}).split(" ")).toContain("justify-center");
  expect(tabsTriggerVariants({}).split(" ")).toContain(
    "data-[state=active]:bg-background",
  );
  expect(tabsContentVariants({}).split(" ")).toContain("mt-2");
});

test("tabs source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Tabs.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
