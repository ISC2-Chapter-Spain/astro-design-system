import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";
import { tabsListVariants, tabsTriggerVariants } from "./types";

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
  expect(list).toContain("h-9");

  const trigger = tabsTriggerVariants({}).split(" ");
  expect(trigger).toContain("data-[state=active]:bg-background");
  expect(trigger).toContain("data-[state=active]:text-foreground");
  expect(trigger).toContain("focus-visible:ring-ring");
  expect(trigger).toContain("disabled:opacity-50");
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
