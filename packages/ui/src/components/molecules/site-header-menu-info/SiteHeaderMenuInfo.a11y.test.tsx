import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { SiteHeaderMenuInfo } from "./SiteHeaderMenuInfo";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("SiteHeaderMenuInfo did not render.");
  }
  return element as HTMLElement;
}

test("the menu info block is one h2 and one paragraph with no axe violations", async () => {
  const block = mount(
    <SiteHeaderMenuInfo
      title="Learning"
      description="ISC2 helps you and your team stay ahead of today's most in-demand cybersecurity skills"
    />,
  );
  const heading = block.querySelector("h2");
  expect(heading?.textContent).toBe("Learning");
  expect(block.querySelector("p")?.textContent).toBe(
    "ISC2 helps you and your team stay ahead of today's most in-demand cybersecurity skills",
  );
  expect(block.querySelectorAll("h1,h2,h3,h4,h5,h6")).toHaveLength(1);
  expect(block.querySelectorAll("a,button,input,select,textarea")).toHaveLength(
    0,
  );
  expect(block.querySelectorAll("img")).toHaveLength(0);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("a long description keeps the block clean for assistive tech", async () => {
  const block = mount(
    <SiteHeaderMenuInfo
      title="Certification"
      description="Every path, every exam objective, and every renewal cycle the chapter covers in one place, written for candidates who study while they work."
    />,
  );
  expect(block.querySelector("h2")?.textContent).toBe("Certification");
  await expectNoA11yViolations(block.outerHTML);
});
