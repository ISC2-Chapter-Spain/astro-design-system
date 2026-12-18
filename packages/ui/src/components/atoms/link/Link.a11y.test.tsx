import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Link } from "./Link";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Link did not render.");
  }
  return element as HTMLElement;
}

test("a named link has a role, a name, and no axe violations", async () => {
  const link = mount(<Link href="/ds">Catalog</Link>);
  expect(link.tagName).toBe("A");
  expect(link.textContent).toBe("Catalog");
  expect(link.getAttribute("href")).toBe("/ds");
  expect(link.getAttribute("data-slot")).toBe("link");
  expect(link.className.split(" ")).toContain("underline");
  expect(link.className).toContain("focus-visible:ring-ring");
  link.focus();
  expect(document.activeElement).toBe(link);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("a link with no accessible name is reported", async () => {
  mount(<Link href="/ds" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});

test("asChild keeps the link role and name", async () => {
  const link = mount(
    <Link asChild>
      <a href="/events">Events</a>
    </Link>,
  );
  expect(link.tagName).toBe("A");
  expect(link.getAttribute("href")).toBe("/events");
  expect(link.textContent).toBe("Events");
  link.focus();
  expect(document.activeElement).toBe(link);
  await expectNoA11yViolations(link.outerHTML);
});

test("a link without the underline keeps its role, name, focus and clean axe run", async () => {
  const link = mount(
    <Link href="/events" underline={false}>
      Events
    </Link>,
  );
  expect(link.tagName).toBe("A");
  expect(link.textContent).toBe("Events");
  expect(link.getAttribute("href")).toBe("/events");
  expect(link.getAttribute("data-slot")).toBe("link");
  expect(link.className.split(" ")).not.toContain("underline");
  expect(link.className).toContain("focus-visible:ring-ring");
  link.focus();
  expect(document.activeElement).toBe(link);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("a no-underline link with no accessible name is still reported", async () => {
  mount(<Link href="/ds" underline={false} />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
