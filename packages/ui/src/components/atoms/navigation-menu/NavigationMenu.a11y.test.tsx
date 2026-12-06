import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./NavigationMenu";
import { navigationMenuItemLinkStyle } from "./types";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Navigation menu did not render.");
  }
  return element as HTMLElement;
}

test("a named trigger can be focused and has no axe violations", async () => {
  const nav = mount(
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Chapter</NavigationMenuTrigger>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>,
  );
  const trigger = nav.querySelector("button");
  expect(trigger?.tagName).toBe("BUTTON");
  expect(trigger?.textContent).toContain("Chapter");
  expect(trigger?.getAttribute("aria-expanded")).toBe("false");
  expect(trigger?.className).toContain("focus-visible:ring-ring");
  trigger?.focus();
  expect(document.activeElement).toBe(trigger);
  await expectNoA11yViolations(nav.outerHTML);
});

test("a trigger with no accessible name is reported", async () => {
  mount(
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("opening the menu exposes a named link and escape closes it", async () => {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub;
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Chapter</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/events">Events</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    );
  });
  const trigger = host.querySelector("button");
  if (!trigger) {
    throw new Error("Navigation menu did not render a trigger.");
  }
  flushSync(() => {
    trigger.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  const link = document.querySelector("a[href='/events']");
  expect(link?.textContent).toBe("Events");
  await expectNoA11yViolations(host.innerHTML);
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("a[href='/events']")).toBeNull();
  document.body.innerHTML = "";
});

test("the open panel exposes every destination as its own named link", async () => {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub;
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Chapter</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                className={navigationMenuItemLinkStyle()}
                href="/events"
              >
                Events
              </NavigationMenuLink>
              <NavigationMenuLink
                className={navigationMenuItemLinkStyle()}
                href="/about"
              >
                About
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    );
  });
  const trigger = host.querySelector("button");
  if (!trigger) {
    throw new Error("Navigation menu did not render a trigger.");
  }
  flushSync(() => {
    trigger.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  const links = [...document.querySelectorAll("a")];
  expect(links.map((link) => link.textContent)).toEqual(["Events", "About"]);
  expect(links[0]).not.toBe(links[1]);
  for (const link of links) {
    expect(link.className).toContain("px-3");
  }
  await expectNoA11yViolations(host.innerHTML);
  flushSync(() => {
    root.unmount();
  });
  document.body.innerHTML = "";
});
