import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { Button } from "../button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./Card";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Card did not render.");
  }
  return element as HTMLElement;
}

test("a card is not a control, and its footer button can be focused", async () => {
  const card = mount(
    <Card>
      <CardHeader>
        <CardTitle>Chapter meeting</CardTitle>
        <CardDescription>Madrid</CardDescription>
      </CardHeader>
      <CardContent>Next session is open to members.</CardContent>
      <CardFooter>
        <Button type="button">Details</Button>
      </CardFooter>
    </Card>,
  );
  const title = card.querySelector('[data-slot="card-title"]');
  const button = card.querySelector("button");
  expect(card.tagName).toBe("DIV");
  expect(card.getAttribute("role")).toBeNull();
  expect(title?.tagName).toBe("DIV");
  expect(button?.textContent).toBe("Details");
  card.focus();
  expect(document.activeElement).not.toBe(card);
  button?.focus();
  expect(document.activeElement).toBe(button);
  await expectNoA11yViolations(card.outerHTML);
});

test("an empty card has no axe violations", async () => {
  const card = mount(<Card />);
  expect(card.getAttribute("data-slot")).toBe("card");
  expect(card.textContent).toBe("");
  card.focus();
  expect(document.activeElement).not.toBe(card);
  await expectNoA11yViolations(card.outerHTML);
});
